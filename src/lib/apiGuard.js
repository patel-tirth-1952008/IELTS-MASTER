import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { rateLimit, getClientIp, RATE_TIERS } from "@/lib/rateLimit";

// Every API route goes through withApiGuard():
//   1. same-origin check on anything that changes state
//   2. rate limit per endpoint and visitor
//   3. session check against the database when `auth` is set
//   4. size-capped JSON body, parsed once and passed on as ctx.body
//   5. errors always come back as JSON, without internals

const MUTATIONS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
const MAX_BODY_BYTES = 64 * 1024;

const DB_DOWN_CODES = ["P1001", "P1002", "P1008", "P1017", "P2024"];
const isDatabaseDown = (err) =>
  DB_DOWN_CODES.includes(err?.code ?? err?.errorCode) ||
  err?.name === "PrismaClientInitializationError";

function sameOrigin(req) {
  const origin = req.headers.get("origin");
  // Browsers always send Origin on cross-site POST/PUT/PATCH/DELETE.
  if (!origin) return req.headers.get("sec-fetch-site") !== "cross-site";
  try {
    const url = new URL(origin);
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    if (url.host === host) return true;
    return (process.env.ALLOWED_ORIGINS ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .includes(url.origin);
  } catch {
    return false;
  }
}

export function jsonError(message, status = 400, extra = {}, headers = {}) {
  return NextResponse.json(
    { success: false, error: message, ...extra },
    { status, headers: { "Cache-Control": "no-store", ...headers } }
  );
}

export function jsonOk(data = {}, status = 200) {
  return NextResponse.json(
    { success: true, ...data },
    { status, headers: { "Cache-Control": "no-store" } }
  );
}

async function readBody(req) {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return { tooLarge: true };
  // Counted while it arrives, so a huge body is never held in memory.
  const chunks = [];
  let size = 0;
  const reader = req.body?.getReader();
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => {});
      return { tooLarge: true };
    }
    chunks.push(value);
  }
  const text = Buffer.concat(chunks).toString("utf8");
  if (!text) return { body: {} };
  try {
    const body = JSON.parse(text);
    return body && typeof body === "object" && !Array.isArray(body) ? { body } : { invalid: true };
  } catch {
    return { invalid: true };
  }
}

/**
 * @param {(req: Request, ctx: {body:object, user:object|null, ip:string, params?:object}) => Promise<Response>} handler
 * @param {{name:string, auth?:boolean, withUser?:boolean}} opts
 *   auth: 401 without a valid session. withUser: resolve the user if signed in.
 */
export function withApiGuard(handler, { name, auth = false, withUser = false }) {
  const tier = RATE_TIERS[name] ?? RATE_TIERS.global;

  return async function guarded(req, ctx) {
    try {
      const mutation = MUTATIONS.has(req.method);
      if (mutation && !sameOrigin(req)) {
        return jsonError("Request blocked: cross-site request rejected.", 403);
      }

      const ip = getClientIp(req);
      const { limited, retryAfter } = await rateLimit({ key: `${name}:${ip}`, ...tier });
      if (limited) {
        return jsonError("Too many requests. Please wait a little and try again.", 429, {}, {
          "Retry-After": String(retryAfter),
        });
      }

      const user = auth || withUser ? await getSessionUser() : null;
      if (auth && !user) {
        return jsonError("Please sign in to do that.", 401, { code: "SIGN_IN_REQUIRED" });
      }

      let body = {};
      if (mutation) {
        const read = await readBody(req);
        if (read.tooLarge) return jsonError("That is too long to send. Please shorten it.", 413);
        if (read.invalid) return jsonError("Invalid request body.", 400);
        body = read.body;
      }

      return await handler(req, { params: await ctx?.params, user, ip, body });
    } catch (err) {
      console.error(`[api:${name}]`, err?.code ?? "", err?.message ?? err);
      if (isDatabaseDown(err)) {
        return jsonError("The server is waking up. Please try again in a few seconds.", 503, {}, {
          "Retry-After": "3",
        });
      }
      return jsonError("Something went wrong. Please try again.", 500);
    }
  };
}

import crypto from "crypto";

// Values that have been published in this repository can never be used as a key.
const PUBLISHED = new Set([
  "default_jwt_secret_must_be_at_least_32_characters_long_for_security",
  "change-me-to-a-random-string-at-least-32-chars-long",
]);
let fallback = null;

function secret() {
  const s =
    process.env.JWT_SECRET || process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "";
  if (s.length >= 32 && !PUBLISHED.has(s)) return s;
  // No usable secret: sign with a random key that exists only in this process.
  // Nobody can forge a session; the cost is that restarts sign everyone out.
  if (!fallback) {
    fallback = crypto.randomBytes(48).toString("hex");
    console.error("[jwt] JWT_SECRET is missing or shorter than 32 characters. Set it; sessions will not survive a restart.");
  }
  return fallback;
}

const sign = (data) => crypto.createHmac("sha256", secret()).update(data).digest("base64url");

export function signToken(payload, expiresInSeconds = 60 * 60 * 24 * 7) {
  const now = Math.floor(Date.now() / 1000);
  const enc = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const data = `${enc({ alg: "HS256", typ: "JWT" })}.${enc({ ...payload, iat: now, exp: now + expiresInSeconds })}`;
  return `${data}.${sign(data)}`;
}

export function verifyToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const given = Buffer.from(parts[2]);
  const expected = Buffer.from(sign(`${parts[0]}.${parts[1]}`));
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

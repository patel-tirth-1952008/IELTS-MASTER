// Rate limiting, locks and counters.
// Uses Upstash Redis when it is configured, and an in-process store otherwise.
// If Redis is slow or down we fall back to the in-process store, so a limit
// never silently switches itself off.

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const REDIS_TIMEOUT_MS = 1500;

const memory = new Map(); // key -> { count, resetAt }
let lastPrune = Date.now();

function pruneMemory(now) {
  if (now - lastPrune < 60_000 && memory.size < 50_000) return;
  lastPrune = now;
  for (const [key, rec] of memory) if (rec.resetAt <= now) memory.delete(key);
}

async function redis(commands) {
  const res = await fetch(`${REDIS_URL}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(REDIS_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  return (await res.json()).map((r) => r?.result);
}

function memoryIncr(key, windowMs) {
  const now = Date.now();
  pruneMemory(now);
  const rec = memory.get(key);
  if (!rec || rec.resetAt <= now) {
    memory.set(key, { count: 1, resetAt: now + windowMs });
    return 1;
  }
  rec.count += 1;
  return rec.count;
}

async function incr(key, windowMs) {
  if (REDIS_URL && REDIS_TOKEN) {
    try {
      const [count] = await redis([["INCR", key], ["PEXPIRE", key, windowMs, "NX"]]);
      if (Number.isFinite(Number(count))) return Number(count);
    } catch (err) {
      console.warn("[rateLimit] redis unavailable, using memory:", err?.message);
    }
  }
  return memoryIncr(key, windowMs);
}

/** Consume one token for `key`. */
export async function rateLimit({ key, limit, windowMs }) {
  const count = await incr(`rl:${key}:${windowMs}`, windowMs);
  const limited = count > limit;
  return {
    limited,
    remaining: Math.max(0, limit - count),
    retryAfter: limited ? Math.ceil(windowMs / 1000) : 0,
  };
}

/** Short lock against double submits. Returns true when acquired. */
export async function acquireLock(key, ttlMs = 30_000) {
  return (await incr(`lock:${key}`, ttlMs)) === 1;
}

export async function releaseLock(key) {
  memory.delete(`lock:${key}`);
  if (REDIS_URL && REDIS_TOKEN) {
    try {
      await redis([["DEL", `lock:${key}`]]);
    } catch {
      /* it expires on its own */
    }
  }
}

/**
 * Client IP. Render sits behind Cloudflare, which overwrites cf-connecting-ip,
 * so a visitor cannot forge it. x-forwarded-for is only a fallback.
 */
export function getClientIp(req) {
  const h = req?.headers;
  if (!h) return "unknown";
  return (
    h.get("cf-connecting-ip") ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

const MIN = 60_000;
export const RATE_TIERS = {
  login: { limit: 10, windowMs: MIN },
  register: { limit: 5, windowMs: 10 * MIN },
  "forgot-password": { limit: 3, windowMs: 15 * MIN },
  "reset-password": { limit: 8, windowMs: 15 * MIN },
  "verify-email": { limit: 10, windowMs: 15 * MIN },
  "resend-verification": { limit: 4, windowMs: 15 * MIN },
  "2fa": { limit: 8, windowMs: 15 * MIN },
  "change-password": { limit: 5, windowMs: 15 * MIN },
  account: { limit: 10, windowMs: 15 * MIN },
  contact: { limit: 3, windowMs: 15 * MIN },
  "score-writing": { limit: 6, windowMs: MIN },
  "score-speaking": { limit: 10, windowMs: MIN },
  "score-reading": { limit: 20, windowMs: MIN },
  "score-listening": { limit: 20, windowMs: MIN },
  submissions: { limit: 60, windowMs: MIN },
  "auth-me": { limit: 120, windowMs: MIN },
  stats: { limit: 120, windowMs: MIN },
  analytics: { limit: 60, windowMs: MIN },
  global: { limit: 100, windowMs: MIN },
};

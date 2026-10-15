const LOCK_THRESHOLD = 5;
import { Redis } from "./redis";

const LOCK_TIME_SECONDS = 900; // 15 minutes
const MAX_ATTEMPTS = 5;

export async function checkAccountLock(email) {
  if (!email || typeof email !== "string") return { isLocked: false };
  const normalized = email.toLowerCase().trim();
  const key = `lockout:${normalized}`;

  try {
    if (!Redis || typeof Redis.get !== "function") return { isLocked: false };
    const attempts = await Redis.get(key);
    if (attempts && parseInt(attempts, 10) >= MAX_ATTEMPTS) {
      let ttl = LOCK_TIME_SECONDS;
      if (typeof Redis.ttl === "function") {
        ttl = await Redis.ttl(key);
      }
      const minutesLeft = Math.ceil((ttl > 0 ? ttl : LOCK_TIME_SECONDS) / 60);
      return {
        isLocked: true,
        reason: `Account temporarily locked due to multiple failed attempts. Try again in ${minutesLeft} minutes.`,
        minutesLeft,
      };
    }
    return { isLocked: false, remainingAttempts: MAX_ATTEMPTS - (parseInt(attempts || "0", 10)) };
  } catch (e) {
    console.warn("[AccountLock] Redis error, allowing pass:", e.message);
    return { isLocked: false };
  }
}

export async function recordFailedLogin(email) {
  if (!email || typeof email !== "string") return;
  const normalized = email.toLowerCase().trim();
  const key = `lockout:${normalized}`;
  try {
    if (!Redis || typeof Redis.incr !== "function") return;
    const count = await Redis.incr(key);
    if (count === 1 && typeof Redis.expire === "function") {
      await Redis.expire(key, LOCK_TIME_SECONDS);
    }
  } catch (e) {
    console.warn("[AccountLock] recordFailedLogin error:", e.message);
  }
}

export async function clearAccountLock(email) {
  if (!email || typeof email !== "string") return;
  const normalized = email.toLowerCase().trim();
  const key = `lockout:${normalized}`;
  try {
    if (!Redis || typeof Redis.del !== "function") return;
    await Redis.del(key);
  } catch (e) {
    console.warn("[AccountLock] clearAccountLock error:", e.message);
  }
}

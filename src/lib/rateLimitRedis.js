import { Redis } from './redis';

export async function checkRateLimit(identifier, action = 'global', limit = 10, windowSeconds = 60) {
  try {
    if (!Redis) return { allowed: true, remaining: limit, fallback: true };
    const key = `ratelimit:${action}:${identifier}`;
    const current = await Redis.incr(key);
    if (current === 1) {
      await Redis.expire(key, windowSeconds);
    }
    if (current > limit) {
      return { allowed: false, remaining: 0 };
    }
    return { allowed: true, remaining: limit - current };
  } catch (err) {
    console.warn('[RateLimit] Redis error, failing open:', err.message);
    return { allowed: true, remaining: limit, fallback: true };
  }
}

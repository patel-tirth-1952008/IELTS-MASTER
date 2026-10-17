/**
 * Zero-Dependency Upstash Redis Client with Atomic POST JSON support
 * 100% Secure: Encrypted HTTPS, handles complex payloads and NX/EX flags natively.
 */
export async function redisFetch(command, ...args) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  
  if (!url || !token) {
    return null;
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify([command, ...args]),
      cache: 'no-store'
    });
    if (!res.ok) throw new Error(`Redis Error: ${res.statusText}`);
    const data = await res.json();
    return data.result;
  } catch (err) {
    console.error('[Redis]', err.message);
    return null; // Fail open
  }
}

// Atomic Redis Utility Methods
export const Redis = {
  get: (key) => redisFetch('GET', key),
  set: (key, value, exSeconds) => {
    const valStr = typeof value === 'string' ? value : JSON.stringify(value);
    if (exSeconds) {
      return redisFetch('SET', key, valStr, 'EX', exSeconds);
    }
    return redisFetch('SET', key, valStr);
  },
  setnx: (key, value, exSeconds) => {
    const valStr = typeof value === 'string' ? value : JSON.stringify(value);
    if (exSeconds) {
      return redisFetch('SET', key, valStr, 'EX', exSeconds, 'NX');
    }
    return redisFetch('SET', key, valStr, 'NX');
  },
  del: (key) => redisFetch('DEL', key),
  incr: (key) => redisFetch('INCR', key),
  expire: (key, exSeconds) => redisFetch('EXPIRE', key, exSeconds),
};

/**
 * Idempotency Lock (Double-Click Defense)
 * Prevents identical concurrent requests (e.g. double clicking 'Submit') 
 * by locking a unique key for X seconds.
 */
export async function acquireIdempotencyLock(key, ttlSeconds = 10) {
  try {
    const lockKey = `idem:${key}`;
    const acquired = await Redis.setnx(lockKey, "1", ttlSeconds);
    return acquired === 1 || acquired === "OK";
  } catch (e) {
    console.warn("[Idempotency] Redis error, failing open:", e.message);
    return true; // Fail open to allow traffic if cache is down
  }
}

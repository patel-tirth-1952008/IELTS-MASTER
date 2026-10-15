const fs = require('fs');
const path = require('path');

// 1. Upgrade src/lib/redis.js to POST JSON payload with atomic support
const redisContent = `/**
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
        Authorization: \`Bearer \${token}\`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify([command, ...args]),
      cache: 'no-store'
    });
    if (!res.ok) throw new Error(\`Redis Error: \${res.statusText}\`);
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
`;

fs.writeFileSync(path.join(__dirname, '../src/lib/redis.js'), redisContent, 'utf8');
console.log('? Updated src/lib/redis.js with atomic setnx & POST body');

// 2. Create src/lib/cache.js with Cache Stampede Guard (Single-Flight & SWR)
const cacheContent = `import { Redis } from './redis';

/**
 * Single-Flight & Stale-While-Revalidate (SWR) Cache Guard
 * Solves the Cache Stampede / Thundering Herd Problem:
 * 
 * 1. If fresh cached data exists -> return immediately (0ms DB load).
 * 2. If stale data exists -> serve stale data instantly, trigger 1 background DB fetch using Redis SETNX lock.
 * 3. If no cache exists -> acquire Redis lock, 1 request fetches DB, others wait briefly and reuse result.
 */
export async function getOrSetCache({
  key,
  fetchFn,
  ttlSeconds = 300,        // 5 mins fresh TTL
  staleSeconds = 3600,     // 1 hr stale grace period
  lockTimeoutSeconds = 5   // 5s mutex lock
}) {
  const now = Math.floor(Date.now() / 1000);

  // 1. Try reading from cache
  const cachedRaw = await Redis.get(key);
  let cachedEnvelope = null;

  if (cachedRaw) {
    try {
      cachedEnvelope = typeof cachedRaw === 'string' ? JSON.parse(cachedRaw) : cachedRaw;
    } catch {
      cachedEnvelope = null;
    }
  }

  // Fresh Hit -> Instant return
  if (cachedEnvelope && cachedEnvelope.freshUntil > now) {
    return cachedEnvelope.data;
  }

  // Stale Hit -> Return stale data now, refresh asynchronously in background
  if (cachedEnvelope && cachedEnvelope.staleUntil > now) {
    // Fire-and-forget background refresh with mutex protection
    refreshInBackground(key, fetchFn, ttlSeconds, staleSeconds, lockTimeoutSeconds);
    return cachedEnvelope.data;
  }

  // Cache Miss or Completely Expired -> Single-Flight Mutex Lock
  const lockKey = \`lock:\${key}\`;
  const lockAcquired = await Redis.setnx(lockKey, '1', lockTimeoutSeconds);

  if (lockAcquired === 'OK' || lockAcquired === 1) {
    try {
      // Single query execution
      const freshData = await fetchFn();
      await storeInCache(key, freshData, ttlSeconds, staleSeconds);
      return freshData;
    } finally {
      await Redis.del(lockKey);
    }
  }

  // Lock acquired by another concurrent request -> Wait briefly and re-fetch from cache
  for (let attempt = 0; attempt < 10; attempt++) {
    await new Promise((res) => setTimeout(res, 150));
    const retryRaw = await Redis.get(key);
    if (retryRaw) {
      try {
        const parsed = typeof retryRaw === 'string' ? JSON.parse(retryRaw) : retryRaw;
        if (parsed && parsed.data) return parsed.data;
      } catch {}
    }
  }

  // Fallback if lock timed out and no cache found -> Query DB directly safely
  const fallbackData = await fetchFn();
  await storeInCache(key, fallbackData, ttlSeconds, staleSeconds);
  return fallbackData;
}

async function storeInCache(key, data, ttlSeconds, staleSeconds) {
  const now = Math.floor(Date.now() / 1000);
  const envelope = {
    data,
    freshUntil: now + ttlSeconds,
    staleUntil: now + staleSeconds
  };
  await Redis.set(key, envelope, staleSeconds);
}

async function refreshInBackground(key, fetchFn, ttlSeconds, staleSeconds, lockTimeoutSeconds) {
  const lockKey = \`lock:\${key}\`;
  const lockAcquired = await Redis.setnx(lockKey, '1', lockTimeoutSeconds);

  if (lockAcquired === 'OK' || lockAcquired === 1) {
    try {
      const freshData = await fetchFn();
      await storeInCache(key, freshData, ttlSeconds, staleSeconds);
    } catch (err) {
      console.error(\`[Cache SWR Refresh Failed for \${key}]\`, err.message);
    } finally {
      await Redis.del(lockKey);
    }
  }
}
`;

fs.writeFileSync(path.join(__dirname, '../src/lib/cache.js'), cacheContent, 'utf8');
console.log('? Created src/lib/cache.js with Single-Flight & SWR Mutex Guard');

import { Redis } from './redis';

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
  const lockKey = `lock:${key}`;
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
  const lockKey = `lock:${key}`;
  const lockAcquired = await Redis.setnx(lockKey, '1', lockTimeoutSeconds);

  if (lockAcquired === 'OK' || lockAcquired === 1) {
    try {
      const freshData = await fetchFn();
      await storeInCache(key, freshData, ttlSeconds, staleSeconds);
    } catch (err) {
      console.error(`[Cache SWR Refresh Failed for ${key}]`, err.message);
    } finally {
      await Redis.del(lockKey);
    }
  }
}

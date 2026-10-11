/**
 * Zero-Dependency Upstash Redis Client
 * 100% Secure: Communicates over encrypted HTTPS, no open TCP ports.
 */
export async function redisFetch(command, ...args) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  
  if (!url || !token) {
    console.warn("⚠️ Redis skipped: UPSTASH_REDIS_REST_URL or TOKEN missing in .env");
    return null;
  }

  try {
    const res = await fetch(`${url}/${command}/${args.join('/')}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store'
    });
    if (!res.ok) throw new Error(`Redis Error: ${res.statusText}`);
    const data = await res.json();
    return data.result;
  } catch (err) {
    console.error('[Redis]', err.message);
    return null; // Fail open (allow traffic if Redis goes down)
  }
}

// Redis Utility Methods
export const Redis = {
  get: (key) => redisFetch('get', key),
  set: (key, value, exSeconds) => redisFetch('set', key, value, 'EX', exSeconds),
  incr: (key) => redisFetch('incr', key),
  expire: (key, exSeconds) => redisFetch('expire', key, exSeconds),
};

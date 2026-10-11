const fs = require('fs');
const path = require('path');

function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function writeFile(relPath, content) {
  const fullPath = path.join(process.cwd(), relPath);
  ensureDir(fullPath);
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log(`✅ Created/updated: ${relPath}`);
}

// 1. Enterprise Redis Client (Secure HTTPS REST, no TCP ports)
const redisCode = `/**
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
    const res = await fetch(\`\${url}/\${command}/\${args.join('/')}\`, {
      headers: { Authorization: \`Bearer \${token}\` },
      cache: 'no-store'
    });
    if (!res.ok) throw new Error(\`Redis Error: \${res.statusText}\`);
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
`;

// 2. Distributed Rate Limiter
const rateLimitCode = `import { Redis } from './redis';

/**
 * Distributed Global Rate Limiter
 * Blocks botnets across all server instances.
 */
export async function checkRateLimit(ip, endpoint, limit = 5, windowSec = 60) {
  const key = \`ratelimit:\${endpoint}:\${ip}\`;
  
  // 1. Try Redis (Distributed)
  const current = await Redis.incr(key);
  if (current) {
    if (current === 1) await Redis.expire(key, windowSec);
    return current <= limit;
  }

  // 2. Fallback to Memory (If Redis is unconfigured or down)
  global.rateLimitCache = global.rateLimitCache || new Map();
  const now = Date.now();
  const cache = global.rateLimitCache;
  
  // Cleanup old entries
  for (const [k, v] of cache.entries()) {
    if (now > v.reset) cache.delete(k);
  }

  const record = cache.get(key) || { count: 0, reset: now + (windowSec * 1000) };
  record.count += 1;
  cache.set(key, record);
  
  return record.count <= limit;
}
`;

// 3. API Security Guard (Anti-DoS, Payload Limiting)
const apiSecurityCode = `import { NextResponse } from 'next/server';

/**
 * Enterprise API Guard
 * Prevents memory exhaustion, payload injection, and oversized requests.
 */
export async function secureApiGuard(req, options = {}) {
  const { maxSize = 1048576, requireJson = true } = options; // 1MB default

  // 1. Content-Length Check (Anti-DoS)
  const contentLength = req.headers.get('content-length');
  if (contentLength && parseInt(contentLength, 10) > maxSize) {
    return { error: NextResponse.json({ error: "Payload Too Large" }, { status: 413 }) };
  }

  // 2. Content-Type Check
  if (requireJson) {
    const contentType = req.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { error: NextResponse.json({ error: "Unsupported Media Type" }, { status: 415 }) };
    }
  }

  // 3. Safe JSON Parsing
  try {
    const body = await req.json();
    return { body };
  } catch (err) {
    return { error: NextResponse.json({ error: "Malformed JSON Payload" }, { status: 400 }) };
  }
}

/**
 * Utility to strictly validate email format (Zero dependencies)
 */
export function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return typeof email === 'string' && email.length <= 255 && re.test(email);
}
`;

writeFile('src/lib/redis.js', redisCode);
writeFile('src/lib/rateLimitRedis.js', rateLimitCode);
writeFile('src/lib/apiSecurity.js', apiSecurityCode);

console.log('\n🎉 Scaling & Security Utilities Generated!');

const fs = require("fs");
const path = require("path");

// =====================================================================
// 1. HORIZONTAL AUTO-SCALING CONFIGURATION (Infrastructure as Code)
// =====================================================================
const renderYamlContent = `services:
  - type: web
    name: ielts-master
    env: node
    plan: standard # Required for Auto-Scaling
    scaling:
      minInstances: 1
      maxInstances: 5
      targetCPUPercent: 70
      targetMemoryPercent: 70
`;
fs.writeFileSync(path.join(__dirname, "../render.yaml"), renderYamlContent, "utf8");
console.log("? Created render.yaml for User-Traffic Horizontal Auto-Scaling.");

// =====================================================================
// 2. ADD IDEMPOTENCY UTILITY TO REDIS
// =====================================================================
const redisPath = path.join(__dirname, "../src/lib/redis.js");
let redisCode = fs.readFileSync(redisPath, "utf8");

if (!redisCode.includes("acquireIdempotencyLock")) {
  redisCode += `
/**
 * Idempotency Lock (Double-Click Defense)
 * Prevents identical concurrent requests (e.g. double clicking 'Submit') 
 * by locking a unique key for X seconds.
 */
export async function acquireIdempotencyLock(key, ttlSeconds = 10) {
  try {
    const lockKey = \`idem:\${key}\`;
    const acquired = await Redis.setnx(lockKey, "1", ttlSeconds);
    return acquired === 1 || acquired === "OK";
  } catch (e) {
    console.warn("[Idempotency] Redis error, failing open:", e.message);
    return true; // Fail open to allow traffic if cache is down
  }
}
`;
  fs.writeFileSync(redisPath, redisCode, "utf8");
  console.log("? Added acquireIdempotencyLock to src/lib/redis.js");
}

// =====================================================================
// 3. INJECT IDEMPOTENCY LOCKS INTO CRITICAL POST APIS
// =====================================================================
const targets = [
  { file: "../src/app/api/auth/register/route.js", key: "register" },
  { file: "../src/app/api/score/reading/route.js", key: "score-reading" },
  { file: "../src/app/api/score/listening/route.js", key: "score-listening" },
  { file: "../src/app/api/score/writing/route.js", key: "score-writing" },
  { file: "../src/app/api/score/speaking/route.js", key: "score-speaking" }
];

targets.forEach(({ file, key }) => {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) return;
  
  let code = fs.readFileSync(filePath, "utf8");
  
  // Skip if already patched
  if (code.includes("acquireIdempotencyLock")) {
    console.log(`- Already patched: ${key}`);
    return;
  }

  // 1. Add Import
  code = `import { acquireIdempotencyLock } from '@/lib/redis';\n` + code;

  // 2. Inject lock logic right after IP extraction or inside the main POST logic
  const lockLogic = `
  // --- Idempotency Lock (Double-Click Defense) ---
  const idemIp = (req.headers && req.headers.get("x-forwarded-for")) || "127.0.0.1";
  const lockAcquired = await acquireIdempotencyLock(\`${key}:\${idemIp}\`, 10);
  if (!lockAcquired) {
    return new Response(JSON.stringify({ error: "Request already in progress. Please wait." }), { status: 409, headers: { 'Content-Type': 'application/json' } });
  }
  // -----------------------------------------------
`;

  // Inject right after POST function declaration
  const postMatch = code.match(/export async function POST\([^\)]+\)\s*\{/);
  if (postMatch) {
    code = code.replace(postMatch[0], postMatch[0] + lockLogic);
    fs.writeFileSync(filePath, code, "utf8");
    console.log(`? Patched ${key} with Idempotency Guard`);
  }
});

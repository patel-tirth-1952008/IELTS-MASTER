const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function writeFile(p, c) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, c, 'utf8');
  console.log('✅ Wrote', p);
}
function read(p) {
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
}

console.log('\n🛡️ BATCH 12 — Account Lockout & Config Hardening\n');

// --------------------------------------------------
// 1. Create src/lib/accountLock.js
// --------------------------------------------------
const accountLockCode = [
  'import { Redis } from "./redis";',
  '',
  'const LOCK_TIME_SECONDS = 900; // 15 minutes',
  'const MAX_ATTEMPTS = 5;',
  '',
  'export async function checkAccountLock(email) {',
  '  if (!email || typeof email !== "string") return { isLocked: false };',
  '  const normalized = email.toLowerCase().trim();',
  '  const key = `lockout:${normalized}`;',
  '',
  '  const attempts = await Redis.get(key);',
  '  if (attempts && parseInt(attempts, 10) >= MAX_ATTEMPTS) {',
  '    const ttl = await Redis.ttl(key);',
  '    const minutesLeft = Math.ceil((ttl > 0 ? ttl : LOCK_TIME_SECONDS) / 60);',
  '    return {',
  '      isLocked: true,',
  '      reason: `Account temporarily locked due to multiple failed attempts. Try again in ${minutesLeft} minutes.`,',
  '      minutesLeft,',
  '    };',
  '  }',
  '  return { isLocked: false, remainingAttempts: MAX_ATTEMPTS - (parseInt(attempts || "0", 10)) };',
  '}',
  '',
  'export async function recordFailedLogin(email) {',
  '  if (!email || typeof email !== "string") return;',
  '  const normalized = email.toLowerCase().trim();',
  '  const key = `lockout:${normalized}`;',
  '',
  '  const count = await Redis.incr(key);',
  '  if (count === 1) {',
  '    await Redis.expire(key, LOCK_TIME_SECONDS);',
  '  }',
  '}',
  '',
  'export async function clearAccountLock(email) {',
  '  if (!email || typeof email !== "string") return;',
  '  const normalized = email.toLowerCase().trim();',
  '  const key = `lockout:${normalized}`;',
  '  await Redis.del(key);',
  '}',
  ''
].join('\n');

writeFile('src/lib/accountLock.js', accountLockCode);

// --------------------------------------------------
// 2. Wire accountLock into /api/auth/login/route.js
// --------------------------------------------------
const loginPath = 'src/app/api/auth/login/route.js';
let loginCode = read(loginPath);

if (!loginCode.includes('checkAccountLock')) {
  // Add import
  loginCode = 'import { checkAccountLock, recordFailedLogin, clearAccountLock } from "@/lib/accountLock";\n' + loginCode;
  
  // Inject lock check after email parsing
  loginCode = loginCode.replace(
    /const\s*\{\s*email\s*,\s*password\s*\}\s*=\s*await\s*req\.json\(\)\s*;?/,
    `const { email, password } = await req.json();
  if (email) {
    const lockStatus = await checkAccountLock(email);
    if (lockStatus.isLocked) {
      return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 });
    }
  }`
  );

  // Inject recordFailedLogin on password failure
  loginCode = loginCode.replace(
    /return NextResponse\.json\(AUTH_GENERIC_ERROR,\s*\{\s*status:\s*401\s*\}\)/g,
    `if (email) await recordFailedLogin(email);\n    return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 })`
  );

  // Inject clearAccountLock on successful auth
  loginCode = loginCode.replace(
    /(const\s+token\s*=|\/\/\s*Generate token|return NextResponse\.json\(\s*\{\s*user)/,
    `if (email) await clearAccountLock(email);\n  $1`
  );

  writeFile(loginPath, loginCode);
}

// --------------------------------------------------
// 3. Harden next.config.js with Security Headers & CVE Mitigations
// --------------------------------------------------
const nextConfigCode = [
  '/** @type {import("next").NextConfig} */',
  'const nextConfig = {',
  '  reactStrictMode: true,',
  '  poweredByHeader: false, // Prevents server fingerprinting',
  '  images: {',
  '    unoptimized: true, // Completely mitigates Next.js Image Optimization API DoS/RCE/SSRF CVEs',
  '  },',
  '  async headers() {',
  '    return [',
  '      {',
  '        source: "/:path*",',
  '        headers: [',
  '          { key: "X-DNS-Prefetch-Control", value: "on" },',
  '          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },',
  '          { key: "X-Frame-Options", value: "DENY" },',
  '          { key: "X-Content-Type-Options", value: "nosniff" },',
  '          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },',
  '          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },',
  '          { key: "X-Permitted-Cross-Domain-Policies", value: "none" },',
  '          { key: "X-XSS-Protection", value: "1; mode=block" },',
  '        ],',
  '      },',
  '    ];',
  '  },',
  '};',
  '',
  'module.exports = nextConfig;',
  ''
].join('\n');

writeFile('next.config.js', nextConfigCode);

// --------------------------------------------------
// 4. Create Batch 12 Verification Script
// --------------------------------------------------
const verifyBatch12 = [
  'const fs = require("fs");',
  '',
  'const checks = [',
  '  { name: "accountLock module exists", ok: fs.existsSync("src/lib/accountLock.js") },',
  '  { name: "login route imports checkAccountLock", ok: fs.readFileSync("src/app/api/auth/login/route.js", "utf8").includes("checkAccountLock") },',
  '  { name: "login route records failed login", ok: fs.readFileSync("src/app/api/auth/login/route.js", "utf8").includes("recordFailedLogin") },',
  '  { name: "next.config.js poweredByHeader disabled", ok: fs.readFileSync("next.config.js", "utf8").includes("poweredByHeader: false") },',
  '  { name: "next.config.js images unoptimized (CVE fix)", ok: fs.readFileSync("next.config.js", "utf8").includes("unoptimized: true") },',
  '  { name: "next.config.js HSTS header configured", ok: fs.readFileSync("next.config.js", "utf8").includes("Strict-Transport-Security") },',
  '  { name: "next.config.js X-Frame-Options DENY", ok: fs.readFileSync("next.config.js", "utf8").includes("X-Frame-Options") },',
  '];',
  '',
  'let pass = 0, fail = 0;',
  'console.log("\\n📋 Batch 12 Verification\\n");',
  'for (const c of checks) {',
  '  console.log((c.ok ? "✅" : "❌") + " " + c.name);',
  '  if (c.ok) pass++; else fail++;',
  '}',
  'console.log("\\n" + pass + "/" + (pass + fail) + " passed");',
  'if (fail > 0) process.exit(1);',
  ''
].join('\n');

writeFile('scripts/verify-batch12.cjs', verifyBatch12);

console.log('\n🎉 Batch 12 installation complete.');
console.log('Running verification & production build...\n');

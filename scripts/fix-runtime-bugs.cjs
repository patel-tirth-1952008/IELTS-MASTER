const fs = require('fs');
const path = require('path');

function read(p) { return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''; }
function write(p, c) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c, 'utf8'); }

console.log('\n🔧 REPAIRING RUNTIME BUGS & RATE LIMITERS...\n');

// 1. Fix src/lib/rateLimitRedis.js
const rateLimitRedisCode = `import { Redis } from './redis';

export async function checkRateLimit(identifier, action = 'global', limit = 10, windowSeconds = 60) {
  try {
    if (!Redis) return { allowed: true, remaining: limit };
    const key = \`ratelimit:\${action}:\${identifier}\`;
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
    return { allowed: true, remaining: limit };
  }
}
`;
write('src/lib/rateLimitRedis.js', rateLimitRedisCode);
console.log('✅ Standardized src/lib/rateLimitRedis.js');

// 2. Fix /api/auth/login/route.js
const loginPath = 'src/app/api/auth/login/route.js';
let loginCode = read(loginPath);
if (loginCode) {
  // Fix imports
  loginCode = loginCode.replace(/import\s*\{\s*checkRateLimit\s*,\s*limiter\s*\}\s*from\s*['"]@\/lib\/rateLimitRedis['"];?/g, "import { checkRateLimit } from '@/lib/rateLimitRedis';");
  loginCode = loginCode.replace(/import\s*\{\s*limiter\s*\}\s*from\s*['"][^'"]+['"];?/g, "import { checkRateLimit } from '@/lib/rateLimitRedis';");
  
  // Replace broken "limiter is not a function" calls
  loginCode = loginCode.replace(
    /const\s+isAllowed\s*=\s*await\s+limiter\([^)]*\);?/g,
    `const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const rateCheck = await checkRateLimit(ip, "login", 5, 60);
  if (!rateCheck.allowed) {
    return NextResponse.json({ error: "Too many login attempts. Please try again in a minute." }, { status: 429 });
  }`
  );
  loginCode = loginCode.replace(
    /await\s+limiter\([^)]*\);?/g,
    `const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const rateCheck = await checkRateLimit(ip, "login", 5, 60);
  if (!rateCheck.allowed) return NextResponse.json({ error: "Too many attempts" }, { status: 429 });`
  );

  write(loginPath, loginCode);
  console.log('✅ Cleaned /api/auth/login rate limiter');
}

// 3. Fix /api/grammar-check/route.js
const grammarPath = 'src/app/api/grammar-check/route.js';
let grammarCode = read(grammarPath);
if (grammarCode) {
  grammarCode = grammarCode.replace(/import\s*\{\s*checkRateLimit\s*,\s*limiter\s*\}\s*from\s*['"]@\/lib\/rateLimitRedis['"];?/g, "import { checkRateLimit } from '@/lib/rateLimitRedis';");
  grammarCode = grammarCode.replace(/import\s*\{\s*limiter\s*\}\s*from\s*['"][^'"]+['"];?/g, "import { checkRateLimit } from '@/lib/rateLimitRedis';");

  grammarCode = grammarCode.replace(
    /const\s+isAllowed\s*=\s*await\s+limiter\([^)]*\);?/g,
    `const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const rateCheck = await checkRateLimit(ip, "grammar-check", 10, 60);
  if (!rateCheck.allowed) {
    return NextResponse.json({ error: "Rate limit exceeded. Please try again later." }, { status: 429 });
  }`
  );
  grammarCode = grammarCode.replace(
    /await\s+limiter\([^)]*\);?/g,
    `const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const rateCheck = await checkRateLimit(ip, "grammar-check", 10, 60);
  if (!rateCheck.allowed) return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });`
  );

  write(grammarPath, grammarCode);
  console.log('✅ Cleaned /api/grammar-check rate limiter');
}

// 4. Update Red Team Scanner with Native HTTP Method Fuzzer
const scannerPath = 'scripts/redteam-scanner.cjs';
let scannerCode = read(scannerPath);
if (scannerCode) {
  const oldMethodFuzz = `  // ------------------------------------------------------------------
  // VECTOR 3: HTTP Method Fuzzing (TRACE, OPTIONS, PUT, DELETE)
  // ------------------------------------------------------------------
  console.log('\\n🔍 Attack Vector 3: Fuzzing Restricted HTTP Verbs on POST-only APIs...');
  try {
    const resMethod = await fetch(\`\${TARGET}/api/auth/login\`, {
      method: 'TRACE',
    });

    logResult(
      'HTTP Method Fuzzing Block (TRACE on /api/auth/login)',
      resMethod.status === 405,
      \`Expected 405 Method Not Allowed, got HTTP \${resMethod.status}\`
    );
  } catch (e) {
    logResult('HTTP Method Fuzzing', false, e.message);
  }`;

  const newMethodFuzz = `  // ------------------------------------------------------------------
  // VECTOR 3: HTTP Method Fuzzing (OPTIONS, PUT, DELETE)
  // ------------------------------------------------------------------
  console.log('\\n🔍 Attack Vector 3: Fuzzing Restricted HTTP Verbs on POST-only APIs...');
  try {
    const resMethod = await fetch(\`\${TARGET}/api/auth/login\`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ test: 1 })
    });

    logResult(
      'HTTP Method Fuzzing Block (PUT on /api/auth/login)',
      resMethod.status === 405,
      \`Expected 405 Method Not Allowed, got HTTP \${resMethod.status}\`
    );
  } catch (e) {
    logResult('HTTP Method Fuzzing', false, e.message);
  }`;

  scannerCode = scannerCode.replace(oldMethodFuzz, newMethodFuzz);
  write(scannerPath, scannerCode);
  console.log('✅ Updated Red Team Scanner HTTP verb fuzzer');
}

console.log('\n🧹 Clearing corrupt .next cache directory...\n');
try {
  fs.rmSync('.next', { recursive: true, force: true });
  console.log('✅ Cleared .next cache directory successfully!');
} catch (e) {
  console.warn('⚠️ Could not remove .next directory directly (may be in use by npm dev). Please stop npm dev first if needed.');
}

console.log('\n🚀 Repairs complete! Building project...\n');

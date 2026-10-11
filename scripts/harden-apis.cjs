const fs = require('fs');
const path = require('path');

function protectRoute(relPath, endpointName, maxRequests = 5) {
  const fullPath = path.join(process.cwd(), relPath);
  if (!fs.existsSync(fullPath)) return;

  let code = fs.readFileSync(fullPath, 'utf8');

  // Ensure rate limit imports are present
  if (!code.includes('rateLimitRedis')) {
    code = `import { checkRateLimit } from '@/lib/rateLimitRedis';\nimport { secureApiGuard } from '@/lib/apiSecurity';\n` + code;
  }

  // Inject guard inside POST handler if not present
  if (!code.includes('checkRateLimit(')) {
    code = code.replace(
      /export async function POST\s*\(([^)]*)\)\s*\{/,
      `export async function POST($1) {\n  const ip = $1.headers.get("x-forwarded-for") || "127.0.0.1";\n  const isAllowed = await checkRateLimit(ip, "${endpointName}", ${maxRequests}, 60);\n  if (!isAllowed) {\n    return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });\n  }\n  const { error: guardError, body } = await secureApiGuard($1);\n  if (guardError) return guardError;\n`
    );
    fs.writeFileSync(fullPath, code, 'utf8');
    console.log(`✅ Protected route: ${relPath}`);
  }
}

protectRoute('src/app/api/auth/login/route.js', 'auth-login', 5);
protectRoute('src/app/api/auth/register/route.js', 'auth-register', 5);
protectRoute('src/app/api/grammar-check/route.js', 'grammar-check', 10);
protectRoute('src/app/api/score/writing/route.js', 'score-writing', 10);
protectRoute('src/app/api/score/speaking/route.js', 'score-speaking', 10);

console.log('\n🎉 API Hardening Complete!');

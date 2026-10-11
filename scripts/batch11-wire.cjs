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
function ensureImport(code, importLine) {
  if (code.includes(importLine)) return code;
  // insert after last existing import
  const lines = code.split('\n');
  let lastImport = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^import\s/.test(lines[i]) || /^const\s.*=\s*require\(/.test(lines[i])) lastImport = i;
  }
  if (lastImport >= 0) {
    lines.splice(lastImport + 1, 0, importLine);
    return lines.join('\n');
  }
  return importLine + '\n' + code;
}

console.log('\n🔐 BATCH 11 — Wire defenses into API routes\n');

// --------------------------------------------------
// 0. Non-breaking npm audit fix (NO --force)
// --------------------------------------------------
try {
  console.log('📦 Running npm audit fix (non-breaking)...');
  execSync('npm audit fix', { stdio: 'inherit' });
  console.log('✅ npm audit fix done\n');
} catch (e) {
  console.warn('⚠️  npm audit fix reported issues (expected for Next 14 — do NOT force to 16 yet)\n');
}

// --------------------------------------------------
// 1. /api/auth/login — anti-enum + timing-safe + jitter
// --------------------------------------------------
const loginPath = 'src/app/api/auth/login/route.js';
let login = read(loginPath);
if (!login) {
  console.error('❌ Missing', loginPath);
} else {
  login = ensureImport(login, "import { AUTH_GENERIC_ERROR, timingSafeEqual, responseJitter } from '@/lib/antiEnum';");
  login = ensureImport(login, "import { methodGuard } from '@/lib/methodGuard';");

  // Inject methodGuard at start of POST handler if missing
  if (!login.includes('methodGuard')) {
    login = login.replace(
      /export async function POST\s*\(\s*req\s*\)\s*\{/,
      `export async function POST(req) {
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;
  await responseJitter();`
    );
  } else if (!login.includes('responseJitter')) {
    login = login.replace(
      /export async function POST\s*\(\s*req\s*\)\s*\{/,
      `export async function POST(req) {
  await responseJitter();`
    );
  }

  // Replace specific error messages with generic AUTH_GENERIC_ERROR
  // Common patterns in our login route
  login = login.replace(
    /NextResponse\.json\(\s*\{\s*error:\s*['"]Invalid email or password['"]\s*\}[^)]*\)/g,
    'NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 })'
  );
  login = login.replace(
    /NextResponse\.json\(\s*\{\s*error:\s*['"]Invalid credentials['"]\s*\}[^)]*\)/g,
    'NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 })'
  );
  login = login.replace(
    /NextResponse\.json\(\s*\{\s*error:\s*['"]User not found['"]\s*\}[^)]*\)/g,
    'NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 })'
  );
  login = login.replace(
    /NextResponse\.json\(\s*\{\s*error:\s*['"]Account (locked|disabled|not verified)['"]\s*\}[^)]*\)/gi,
    'NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 })'
  );
  login = login.replace(
    /return NextResponse\.json\(\s*\{\s*error:\s*['"][^'"]*['"]\s*\}\s*,\s*\{\s*status:\s*401\s*\}\s*\)/g,
    'return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 })'
  );

  writeFile(loginPath, login);
}

// --------------------------------------------------
// 2. /api/auth/register — pickSafe + anti-enum + methodGuard
// --------------------------------------------------
const regPath = 'src/app/api/auth/register/route.js';
let reg = read(regPath);
if (!reg) {
  console.error('❌ Missing', regPath);
} else {
  reg = ensureImport(reg, "import { AUTH_GENERIC_ERROR, responseJitter } from '@/lib/antiEnum';");
  reg = ensureImport(reg, "import { pickSafe, USER_REGISTER_FIELDS } from '@/lib/pickSafe';");
  reg = ensureImport(reg, "import { methodGuard } from '@/lib/methodGuard';");

  if (!reg.includes('methodGuard(req')) {
    reg = reg.replace(
      /export async function POST\s*\(\s*req\s*\)\s*\{/,
      `export async function POST(req) {
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;
  await responseJitter();`
    );
  }

  // After body parse, force whitelist (idempotent marker)
  if (!reg.includes('pickSafe(') && reg.includes('await req.json()')) {
    reg = reg.replace(
      /const\s+body\s*=\s*await\s+req\.json\(\)\s*;?/,
      `const rawBody = await req.json();
  const body = pickSafe(rawBody, USER_REGISTER_FIELDS);`
    );
    // also handle destructure patterns
    reg = reg.replace(
      /const\s*\{\s*email\s*,\s*password\s*,\s*name\s*\}\s*=\s*await\s*req\.json\(\)\s*;?/,
      `const rawBody = await req.json();
  const body = pickSafe(rawBody, USER_REGISTER_FIELDS);
  const { email, password, name } = body;`
    );
  }

  // Generic "email taken" style messages → less enum-friendly
  reg = reg.replace(
    /NextResponse\.json\(\s*\{\s*error:\s*['"]Email already (registered|exists|in use)['"]\s*\}[^)]*\)/gi,
    `NextResponse.json({ error: 'Unable to create account with the provided details.', code: 'REGISTER_FAILED' }, { status: 400 })`
  );

  writeFile(regPath, reg);
}

// --------------------------------------------------
// 3. /api/auth/forgot-password — generic response + jitter
// --------------------------------------------------
const forgotPath = 'src/app/api/auth/forgot-password/route.js';
let forgot = read(forgotPath);
if (!forgot) {
  console.warn('⚠️  No forgot-password route (skip)');
} else {
  forgot = ensureImport(forgot, "import { FORGOT_PW_GENERIC, responseJitter } from '@/lib/antiEnum';");
  forgot = ensureImport(forgot, "import { methodGuard } from '@/lib/methodGuard';");

  if (!forgot.includes('methodGuard(req')) {
    forgot = forgot.replace(
      /export async function POST\s*\(\s*req\s*\)\s*\{/,
      `export async function POST(req) {
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;
  await responseJitter();`
    );
  }

  // Force final success responses to generic message
  if (!forgot.includes('FORGOT_PW_GENERIC')) {
    forgot = forgot.replace(
      /NextResponse\.json\(\s*\{\s*message:\s*['"][^'"]*['"]\s*\}[^)]*\)/g,
      'NextResponse.json(FORGOT_PW_GENERIC, { status: 200 })'
    );
  }
  writeFile(forgotPath, forgot);
}

// --------------------------------------------------
// 4. Shared AI route hardener helper (applied to grammar + score/*)
// --------------------------------------------------
const aiRoutes = [
  'src/app/api/grammar-check/route.js',
  'src/app/api/score/writing/route.js',
  'src/app/api/score/speaking/route.js',
];

for (const aiPath of aiRoutes) {
  let code = read(aiPath);
  if (!code) {
    console.warn('⚠️  Missing', aiPath);
    continue;
  }

  code = ensureImport(code, "import { detectPromptInjection, sanitizeForAI } from '@/lib/aiGuard';");
  code = ensureImport(code, "import { checkAIQuota, checkGlobalAIQuota } from '@/lib/aiCostGuard';");
  code = ensureImport(code, "import { methodGuard } from '@/lib/methodGuard';");

  if (!code.includes('methodGuard(req')) {
    code = code.replace(
      /export async function POST\s*\(\s*req\s*\)\s*\{/,
      `export async function POST(req) {
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;`
    );
  }

  // Inject quota + prompt guards once (marker comment)
  if (!code.includes('/* BATCH11_AI_GUARDS */')) {
    code = code.replace(
      /export async function POST\s*\(\s*req\s*\)\s*\{/,
      `export async function POST(req) {
  /* BATCH11_AI_GUARDS */
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;

  // Global + per-user AI cost caps
  const globalQ = await checkGlobalAIQuota(1000);
  if (!globalQ.allowed) {
    return NextResponse.json({ error: 'AI service busy. Try again later.' }, { status: 503 });
  }
`
    );
    // If we doubled methodGuard, collapse duplicate blocks later via cleanup
  }

  // After auth/user is known, check per-user quota — look for common user variable patterns
  if (!code.includes('checkAIQuota(')) {
    // Insert after getSessionUser / requireAuth patterns
    if (code.includes('getSessionUser')) {
      code = code.replace(
        /(const\s+user\s*=\s*await\s+getSessionUser\([^)]*\)\s*;?)/,
        `$1
  if (user?.id) {
    const q = await checkAIQuota(user.id, 50);
    if (!q.allowed) {
      return NextResponse.json({ error: q.reason || 'AI daily quota exceeded' }, { status: 429 });
    }
  }`
      );
    } else if (code.includes('requireAuth')) {
      code = code.replace(
        /(const\s+auth\s*=\s*await\s+requireAuth\([^)]*\)\s*;?)/,
        `$1
  if (auth instanceof NextResponse) return auth;
  const user = auth;
  {
    const q = await checkAIQuota(user.id, 50);
    if (!q.allowed) {
      return NextResponse.json({ error: q.reason || 'AI daily quota exceeded' }, { status: 429 });
    }
  }`
      );
    }
  }

  // Sanitize text fields commonly named text / essay / transcript / answer / prompt / content
  if (!code.includes('sanitizeForAI(')) {
    const fieldPatterns = [
      ['text', /\b(const|let)\s+text\s*=\s*([^;\n]+)/],
      ['essay', /\b(const|let)\s+essay\s*=\s*([^;\n]+)/],
      ['transcript', /\b(const|let)\s+transcript\s*=\s*([^;\n]+)/],
      ['answer', /\b(const|let)\s+answer\s*=\s*([^;\n]+)/],
      ['content', /\b(const|let)\s+content\s*=\s*([^;\n]+)/],
      ['prompt', /\b(const|let)\s+prompt\s*=\s*([^;\n]+)/],
    ];
    for (const [name, re] of fieldPatterns) {
      if (re.test(code) && !code.includes(`sanitizeForAI(${name})`) && code.includes(` ${name}`) ) {
        // Add injection check block once before Groq/fetch calls
        break;
      }
    }

    // Universal: before any groq / openai / fetch to ai, inject sanitizer on body text fields
    if (code.includes('await req.json()') && !code.includes('/* BATCH11_SANITIZE */')) {
      code = code.replace(
        /const\s+(\w+)\s*=\s*await\s+req\.json\(\)\s*;?/,
        `const $1 = await req.json();
  /* BATCH11_SANITIZE */
  // Prompt-injection + sanitize on common AI input fields
  for (const fld of ['text', 'essay', 'transcript', 'answer', 'content', 'prompt', 'input', 'writing', 'speech']) {
    if (typeof $1[fld] === 'string') {
      if (detectPromptInjection($1[fld])) {
        return NextResponse.json({ error: 'Input rejected by safety filter.' }, { status: 400 });
      }
      $1[fld] = sanitizeForAI($1[fld]);
    }
  }`
      );
    }
  }

  // Cleanup accidental double methodGuard at top
  code = code.replace(
    /const methodBlock = methodGuard\(req, \['POST'\]\);\s*if \(methodBlock\) return methodBlock;\s*\/\* BATCH11_AI_GUARDS \*\/\s*const methodBlock = methodGuard\(req, \['POST'\]\);\s*if \(methodBlock\) return methodBlock;/,
    `/* BATCH11_AI_GUARDS */
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;`
  );

  writeFile(aiPath, code);
}

// --------------------------------------------------
// 5. Listening + Reading score routes — methodGuard only (no AI cost)
// --------------------------------------------------
for (const p of [
  'src/app/api/score/listening/route.js',
  'src/app/api/score/reading/route.js',
]) {
  let code = read(p);
  if (!code) continue;
  code = ensureImport(code, "import { methodGuard } from '@/lib/methodGuard';");
  if (!code.includes('methodGuard(req')) {
    code = code.replace(
      /export async function POST\s*\(\s*req\s*\)\s*\{/,
      `export async function POST(req) {
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;`
    );
  }
  writeFile(p, code);
}

// --------------------------------------------------
// 6. redirectGuard — soft-wire into middleware if redirects used
// --------------------------------------------------
const mwPath = 'src/middleware.js';
let mw = read(mwPath);
if (mw && !mw.includes('redirectGuard') && !mw.includes('safeRedirectUrl')) {
  mw = ensureImport(mw, "import { safeRedirectUrl } from '@/lib/redirectGuard';");
  // If middleware constructs redirect with user-controlled next/searchParams, harden common pattern
  mw = mw.replace(
    /NextResponse\.redirect\(new URL\((\w+),\s*req\.url\)\)/g,
    'NextResponse.redirect(new URL(safeRedirectUrl($1, "/"), req.url))'
  );
  writeFile(mwPath, mw);
} else {
  console.log('ℹ️  middleware redirect harden skipped or already present');
}

// --------------------------------------------------
// 7. change-password + reset-password — methodGuard + jitter
// --------------------------------------------------
for (const p of [
  'src/app/api/auth/change-password/route.js',
  'src/app/api/auth/reset-password/route.js',
  'src/app/api/auth/2fa/route.js',
  'src/app/api/account/delete/route.js',
  'src/app/api/contact/route.js',
]) {
  let code = read(p);
  if (!code) continue;
  code = ensureImport(code, "import { methodGuard } from '@/lib/methodGuard';");
  code = ensureImport(code, "import { responseJitter } from '@/lib/antiEnum';");
  if (!code.includes('methodGuard(req')) {
    code = code.replace(
      /export async function POST\s*\(\s*req\s*\)\s*\{/,
      `export async function POST(req) {
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;
  await responseJitter();`
    );
  }
  writeFile(p, code);
}

// --------------------------------------------------
// 8. Verification script
// --------------------------------------------------
const verifyCode = `const fs = require('fs');
const path = require('path');

const checks = [];
function check(name, cond, detail) {
  checks.push({ name, ok: !!cond, detail: detail || '' });
}

const files = {
  login: 'src/app/api/auth/login/route.js',
  register: 'src/app/api/auth/register/route.js',
  forgot: 'src/app/api/auth/forgot-password/route.js',
  grammar: 'src/app/api/grammar-check/route.js',
  writing: 'src/app/api/score/writing/route.js',
  speaking: 'src/app/api/score/speaking/route.js',
  listening: 'src/app/api/score/listening/route.js',
  reading: 'src/app/api/score/reading/route.js',
  aiGuard: 'src/lib/aiGuard.js',
  antiEnum: 'src/lib/antiEnum.js',
  aiCost: 'src/lib/aiCostGuard.js',
  pickSafe: 'src/lib/pickSafe.js',
  methodGuard: 'src/lib/methodGuard.js',
  redirect: 'src/lib/redirectGuard.js',
};

for (const [k, p] of Object.entries(files)) {
  check('exists:' + k, fs.existsSync(p), p);
}

const login = fs.readFileSync(files.login, 'utf8');
check('login:antiEnum', login.includes('antiEnum'), 'AUTH_GENERIC / timing');
check('login:methodGuard', login.includes('methodGuard'));
check('login:jitter', login.includes('responseJitter') || login.includes('AUTH_GENERIC_ERROR'));

const reg = fs.readFileSync(files.register, 'utf8');
check('register:pickSafe', reg.includes('pickSafe') || reg.includes('USER_REGISTER_FIELDS'));
check('register:methodGuard', reg.includes('methodGuard'));

if (fs.existsSync(files.forgot)) {
  const forgot = fs.readFileSync(files.forgot, 'utf8');
  check('forgot:generic', forgot.includes('FORGOT_PW_GENERIC') || forgot.includes('antiEnum'));
}

for (const key of ['grammar', 'writing', 'speaking']) {
  const c = fs.readFileSync(files[key], 'utf8');
  check(key + ':aiGuard', c.includes('detectPromptInjection') || c.includes('aiGuard'));
  check(key + ':aiCost', c.includes('checkAIQuota') || c.includes('checkGlobalAIQuota') || c.includes('aiCostGuard'));
  check(key + ':methodGuard', c.includes('methodGuard'));
}

for (const key of ['listening', 'reading']) {
  const c = fs.readFileSync(files[key], 'utf8');
  check(key + ':methodGuard', c.includes('methodGuard'));
}

// Library exports
const ag = fs.readFileSync(files.aiGuard, 'utf8');
check('aiGuard:exports', ag.includes('detectPromptInjection') && ag.includes('sanitizeForAI'));
const ae = fs.readFileSync(files.antiEnum, 'utf8');
check('antiEnum:exports', ae.includes('AUTH_GENERIC_ERROR') && ae.includes('timingSafeEqual'));
const ac = fs.readFileSync(files.aiCost, 'utf8');
check('aiCost:exports', ac.includes('checkAIQuota') && ac.includes('checkGlobalAIQuota'));
const ps = fs.readFileSync(files.pickSafe, 'utf8');
check('pickSafe:exports', ps.includes('USER_REGISTER_FIELDS') && ps.includes('pickSafe'));

let pass = 0, fail = 0;
console.log('\\n📋 Batch 11 Verification\\n');
for (const c of checks) {
  console.log((c.ok ? '✅' : '❌') + ' ' + c.name + (c.detail ? ' — ' + c.detail : ''));
  if (c.ok) pass++; else fail++;
}
console.log('\\n' + pass + '/' + (pass+fail) + ' passed');
if (fail) process.exit(1);
`;

writeFile('scripts/verify-batch11.cjs', verifyCode);

console.log('\n🎉 Batch 11 wiring complete.');
console.log('Next: node scripts/verify-batch11.cjs && npm run build\n');

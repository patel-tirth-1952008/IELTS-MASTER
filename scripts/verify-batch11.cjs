const fs = require('fs');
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
console.log('\n📋 Batch 11 Verification\n');
for (const c of checks) {
  console.log((c.ok ? '✅' : '❌') + ' ' + c.name + (c.detail ? ' — ' + c.detail : ''));
  if (c.ok) pass++; else fail++;
}
console.log('\n' + pass + '/' + (pass+fail) + ' passed');
if (fail) process.exit(1);

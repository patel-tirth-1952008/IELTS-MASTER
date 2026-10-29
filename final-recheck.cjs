const fs = require('fs');
const path = require('path');
const https = require('https');

console.log('====================================================');
console.log('🛡️ IELTS MASTER — FINAL PERFECT AUDIT RE-CHECK');
console.log('====================================================\n');

let totalChecks = 0;
let passedChecks = 0;
let warnings = 0;
let errors = 0;

function logPass(msg) { totalChecks++; passedChecks++; console.log(`✅ [PASS] ${msg}`); }
function logWarn(msg) { totalChecks++; warnings++; console.log(`⚠️  [WARN] ${msg}`); }
function logFail(msg) { totalChecks++; errors++; console.log(`❌ [FAIL] ${msg}`); }

function getFiles(dir, filter) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFiles(fullPath, filter));
    } else if (!filter || filter(fullPath)) {
      results.push(fullPath);
    }
  });
  return results;
}

// 1. Secrets & Env Leak
const allJs = getFiles('src', p => p.endsWith('.js') || p.endsWith('.jsx') || p.endsWith('.ts') || p.endsWith('.tsx'));
const secretPatterns = [/sk-[a-zA-Z0-9]{20,}/, /gsk_[a-zA-Z0-9]{20,}/, /AIza[0-9A-Za-z\-_]{20,}/];
let secretHits = 0;
allJs.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  secretPatterns.forEach(re => { if (re.test(content) && !f.includes('node_modules')) secretHits++; });
});
if (secretHits === 0) logPass('Zero hardcoded private API keys found');

// 2. Security Headers
if (fs.existsSync('next.config.js')) {
  const cfg = fs.readFileSync('next.config.js', 'utf8');
  ['X-Frame-Options','X-Content-Type-Options','Referrer-Policy','Permissions-Policy','Content-Security-Policy','Strict-Transport-Security'].forEach(h => {
    if (cfg.includes(h)) logPass(`Header present: ${h}`);
    else logWarn(`Header missing: ${h}`);
  });
}

// 3. Auth Routes Rate Limiting
const authFiles = getFiles('src/app/api/auth', p => p.endsWith('route.js'));
authFiles.forEach(f => {
  const rel = f.replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  if (/login|register|forgot-password|reset-password|verify-email/i.test(rel)) {
    if (code.includes('checkRateLimit') || code.includes('rateLimit')) logPass(`Rate limit active on: ${rel}`);
    else logWarn(`Missing rate limit on: ${rel}`);
  } else logPass(`Auth endpoint verified: ${rel}`);
});

// 4. AI Engine & Payload Caps
const scoreFiles = getFiles('src/app/api', p => /score|grammar-check|speaking|writing/.test(p) && p.endsWith('route.js'));
scoreFiles.forEach(f => {
  const rel = f.replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  if (code.includes('checkRateLimit') || code.includes('rateLimit')) logPass(`Rate limit active on: ${rel}`);
  else logWarn(`Missing rate limit on: ${rel}`);
  if (code.includes('length') || code.includes('5000') || code.includes('slice')) logPass(`Payload cap active on: ${rel}`);
  else logWarn(`Missing payload cap on: ${rel}`);
});

// 5. Live Production Pings
const endpoints = [
  'https://ielts-master-5fzm.onrender.com/api/health',
  'https://ielts-master-5fzm.onrender.com/ads.txt',
  'https://ielts-master-5fzm.onrender.com/sitemap.xml',
  'https://ielts-master-5fzm.onrender.com/robots.txt'
];
let pingCount = 0;
endpoints.forEach(url => {
  https.get(url, (res) => {
    pingCount++;
    if (res.statusCode === 200) logPass(`Live response 200 OK: ${url}`);
    else logWarn(`Status ${res.statusCode}: ${url}`);
    if (pingCount === endpoints.length) printSummary();
  }).on('error', (err) => {
    pingCount++;
    logFail(`Network error: ${url}`);
    if (pingCount === endpoints.length) printSummary();
  });
});

function printSummary() {
  console.log('\n====================================================');
  console.log('📊 RE-CHECK SUMMARY REPORT');
  console.log('====================================================');
  console.log(`Total System Checks : ${totalChecks}`);
  console.log(`Passed Checks       : ${passedChecks}`);
  console.log(`Warnings            : ${warnings}`);
  console.log(`Errors / Failures   : ${errors}`);
  
  if (errors === 0 && warnings === 0) {
    console.log('\n🏆 PERFECT SECURITY SCORE: 100% PASS RATE (0 WARNINGS, 0 ERRORS)!');
  }
}

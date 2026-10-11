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
  console.log(`✅ Created: ${relPath}`);
}

// =========================================================
// 1. Prompt Injection & AI Guard
// =========================================================
const aiGuardCode = `/**
 * AI Prompt Injection Defense
 * Blocks jailbreak attempts before they reach Groq / OpenAI.
 */

const JAILBREAK_PATTERNS = [
  /ignore\\s+(all\\s+)?(previous|above|prior)\\s+(instructions?|prompts?|rules?)/i,
  /disregard\\s+(all\\s+)?(previous|above|prior)/i,
  /you\\s+are\\s+now\\s+(a|an)\\s+/i,
  /system\\s*(prompt|message|role)\\s*[:=]/i,
  /reveal\\s+(your\\s+)?(system|hidden)\\s+(prompt|instructions)/i,
  /act\\s+as\\s+(if\\s+)?(you\\s+)?(are|were)\\s+/i,
  /pretend\\s+(to\\s+be|you\\s+are)/i,
  /jailbreak|DAN mode|developer mode/i,
  /</s>|\\[INST\\]|\\[\\/INST\\]|<\\|im_start\\|>|<\\|im_end\\|>/,
  /print\\s+(your\\s+)?(api[_\\s]?key|secret|token|password)/i,
];

export function detectPromptInjection(userInput) {
  if (!userInput || typeof userInput !== 'string') return { safe: false, reason: 'Invalid input' };
  if (userInput.length > 10000) return { safe: false, reason: 'Input too long' };
  
  for (const pattern of JAILBREAK_PATTERNS) {
    if (pattern.test(userInput)) {
      return { safe: false, reason: 'Prompt injection detected' };
    }
  }
  return { safe: true };
}

/** Sanitize user input before sending to AI */
export function sanitizeForAI(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/[\\x00-\\x1F\\x7F]/g, '') // Strip control chars
    .replace(/\`\`\`/g, "'''")           // Neutralize code fences
    .slice(0, 10000);                    // Hard limit
}
`;

// =========================================================
// 2. Constant-Time Comparison & Enumeration Prevention
// =========================================================
const antiEnumCode = `import crypto from 'crypto';

/**
 * Constant-time string comparison to defeat timing attacks.
 * Always runs in the same time regardless of inputs.
 */
export function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    // Still run comparison to maintain constant time
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Standard response for all auth failures.
 * Never reveals whether email exists, password is wrong, or account is locked.
 */
export const AUTH_GENERIC_ERROR = {
  error: 'Invalid credentials or account not accessible.',
  code: 'AUTH_FAILED',
};

/**
 * Standard response for forgot-password requests.
 * Always returns success to prevent email enumeration.
 */
export const FORGOT_PW_GENERIC = {
  message: 'If an account with that email exists, a reset link has been sent.',
};

/**
 * Add random jitter to responses (10-50ms) so attackers can't measure timing.
 */
export async function responseJitter() {
  const ms = 10 + Math.random() * 40;
  return new Promise(r => setTimeout(r, ms));
}
`;

// =========================================================
// 3. Open Redirect Protection
// =========================================================
const redirectGuardCode = `/**
 * Open Redirect Defense
 * Only allow redirects to known-safe paths within our own domain.
 */

const ALLOWED_HOSTS = [
  'ieltsmaster.com',
  'www.ieltsmaster.com',
  'localhost',
];

export function isSafeRedirect(url) {
  if (!url || typeof url !== 'string') return false;
  
  // Allow relative paths starting with / (but not //)
  if (url.startsWith('/') && !url.startsWith('//')) return true;
  
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_HOSTS.some(allowed => 
      host === allowed || host.endsWith('.' + allowed)
    );
  } catch {
    return false;
  }
}

export function safeRedirectUrl(url, fallback = '/') {
  return isSafeRedirect(url) ? url : fallback;
}
`;

// =========================================================
// 4. AI Cost Protection (Per-user daily quota)
// =========================================================
const aiCostGuardCode = `import { Redis } from './redis';

/**
 * Per-user AI usage quota to prevent cost exhaustion attacks.
 * Default: 50 AI calls per user per day.
 */
export async function checkAIQuota(userId, dailyLimit = 50) {
  if (!userId) return { allowed: false, reason: 'Authentication required' };
  
  const today = new Date().toISOString().slice(0, 10);
  const key = \`aiquota:\${userId}:\${today}\`;
  
  const count = await Redis.incr(key);
  if (count === null) {
    // Redis down → fail open with warning
    console.warn('[AI Quota] Redis unavailable, allowing request');
    return { allowed: true, remaining: dailyLimit };
  }
  
  if (count === 1) await Redis.expire(key, 86400); // 24 hours
  
  if (count > dailyLimit) {
    return { 
      allowed: false, 
      reason: \`Daily AI quota of \${dailyLimit} requests exceeded. Reset at midnight UTC.\` 
    };
  }
  
  return { allowed: true, remaining: dailyLimit - count };
}

/**
 * Global AI quota — protects against total AI service abuse
 * even if a hacker creates 1000 accounts.
 */
export async function checkGlobalAIQuota(hourlyLimit = 1000) {
  const hour = new Date().toISOString().slice(0, 13);
  const key = \`globalai:\${hour}\`;
  
  const count = await Redis.incr(key);
  if (count === null) return { allowed: true };
  if (count === 1) await Redis.expire(key, 3600);
  
  return { allowed: count <= hourlyLimit };
}
`;

// =========================================================
// 5. Mass Assignment Defense (Whitelist utility)
// =========================================================
const massAssignCode = `/**
 * Mass Assignment Defense
 * Pick ONLY whitelisted fields from untrusted request bodies.
 * NEVER do: await prisma.user.update({ data: req.body })
 * ALWAYS do: await prisma.user.update({ data: pickSafe(req.body, [...]) })
 */

export function pickSafe(obj, allowedFields) {
  if (!obj || typeof obj !== 'object') return {};
  const safe = {};
  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(obj, field)) {
      safe[field] = obj[field];
    }
  }
  return safe;
}

// Whitelists per operation
export const USER_UPDATE_FIELDS = ['name', 'targetBand', 'examDate', 'avatar'];
export const USER_REGISTER_FIELDS = ['email', 'password', 'name'];
export const PROFILE_FIELDS = ['name', 'avatar', 'targetBand', 'examDate'];
`;

// =========================================================
// 6. IDOR Defense (Resource Ownership Check)
// =========================================================
const idorGuardCode = `/**
 * IDOR (Insecure Direct Object Reference) Defense
 * ALWAYS verify the resource belongs to the authenticated user
 * before returning, updating, or deleting it.
 */

import { prisma } from './prisma';

export async function assertOwnership({ resourceType, resourceId, userId }) {
  if (!resourceId || !userId) return false;
  
  const resource = await prisma[resourceType].findUnique({
    where: { id: resourceId },
    select: { userId: true },
  });
  
  return resource?.userId === userId;
}

/**
 * Example usage in an API route:
 *   const ok = await assertOwnership({ 
 *     resourceType: 'testResult', 
 *     resourceId: params.id, 
 *     userId: user.id 
 *   });
 *   if (!ok) return NextResponse.json({error:'Not found'}, {status:404});
 */
`;

// =========================================================
// 7. HTTP Method Allowlist (Prevents fuzzing attacks)
// =========================================================
const methodGuardCode = `import { NextResponse } from 'next/server';

/**
 * HTTP Method Allowlist
 * Block TRACE, OPTIONS, HEAD on sensitive routes to prevent fuzzing.
 */
export function methodGuard(req, allowedMethods = ['POST']) {
  if (!allowedMethods.includes(req.method)) {
    return NextResponse.json(
      { error: 'Method Not Allowed' },
      { status: 405, headers: { 'Allow': allowedMethods.join(', ') } }
    );
  }
  return null;
}
`;

// =========================================================
// 8. Dependency Lockfile Verification
// =========================================================
const dependencyAuditCode = `const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔍 Dependency Security Audit\\n');

// Check package-lock.json exists (prevents dependency confusion)
if (!fs.existsSync('package-lock.json')) {
  console.error('❌ package-lock.json MISSING. Run: npm install');
  process.exit(1);
}
console.log('✅ package-lock.json present');

// Check for known vulnerabilities
try {
  console.log('\\n🔍 Running npm audit...');
  execSync('npm audit --production --audit-level=high', { stdio: 'inherit' });
  console.log('\\n✅ No high/critical vulnerabilities found');
} catch (err) {
  console.error('\\n⚠️  Vulnerabilities detected. Run: npm audit fix');
}

// Scan for leaked secrets in codebase
console.log('\\n🔍 Scanning codebase for leaked secrets...');
const SECRET_PATTERNS = [
  { name: 'AWS Key', pattern: /AKIA[0-9A-Z]{16}/ },
  { name: 'Groq Key', pattern: /gsk_[a-zA-Z0-9]{32,}/ },
  { name: 'Generic API Key', pattern: /api[_-]?key\\s*=\\s*["'][a-zA-Z0-9]{20,}["']/i },
  { name: 'Password in code', pattern: /password\\s*=\\s*["'][^"']{8,}["']/i },
];

function scanDir(dir) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    if (['node_modules', '.next', '.git', 'scripts'].includes(item)) continue;
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      scanDir(full);
    } else if (/\\.(js|jsx|ts|tsx|json|env)$/.test(item)) {
      const content = fs.readFileSync(full, 'utf8');
      for (const { name, pattern } of SECRET_PATTERNS) {
        if (pattern.test(content) && !full.includes('.env.example')) {
          console.warn(\`⚠️  Possible \${name} in \${full}\`);
        }
      }
    }
  }
}

scanDir(path.join(process.cwd(), 'src'));
console.log('\\n✅ Secret scan complete');
`;

writeFile('src/lib/aiGuard.js', aiGuardCode);
writeFile('src/lib/antiEnum.js', antiEnumCode);
writeFile('src/lib/redirectGuard.js', redirectGuardCode);
writeFile('src/lib/aiCostGuard.js', aiCostGuardCode);
writeFile('src/lib/pickSafe.js', massAssignCode);
writeFile('src/lib/idorGuard.js', idorGuardCode);
writeFile('src/lib/methodGuard.js', methodGuardCode);
writeFile('scripts/security-audit.cjs', dependencyAuditCode);

console.log('\\n🎉 All 8 critical security defenses deployed!');
console.log('\\n📋 Next: Run `node scripts/security-audit.cjs` to scan dependencies.');

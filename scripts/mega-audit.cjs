const fs = require('fs');
const path = require('path');

const root = process.cwd();
const check = (p) => fs.existsSync(path.join(root, p));
const read = (p) => check(p) ? fs.readFileSync(path.join(root, p), 'utf8') : '';
const contains = (p, needle) => read(p).includes(needle);

const results = [];
function test(label, pass, note = '') {
  results.push({ label, pass, note });
}

// === LEGAL ===
test('Privacy Policy page', check('src/app/privacy/page.js'));
test('Terms of Service page', check('src/app/terms/page.js'));
test('Refund Policy page', check('src/app/refund/page.js'));
test('Cookie Policy page', check('src/app/cookies/page.js'));
test('Cookie Consent Banner component', check('src/components/CookieBanner.js'));
test('Contact page', check('src/app/contact/page.js'));
test('About page', check('src/app/about/page.js'));

// === SECURITY: AUTH ===
test('JWT uses HttpOnly cookie (no localStorage)', contains('src/lib/auth.js', 'httpOnly: true'));
test('CSRF double-submit token', contains('src/lib/auth.js', 'CSRF_COOKIE'));
test('bcrypt password hashing', contains('src/lib/auth.js', 'bcrypt.hash'));
test('Token versioning (session revocation)', contains('src/lib/auth.js', 'tokenVersion'));
test('requireAuth guard exported', contains('src/lib/auth.js', 'export async function requireAuth'));
test('Account lock after failed logins', contains('src/lib/auth.js', 'lockedUntil'));
test('/api/auth/login exists', check('src/app/api/auth/login/route.js'));
test('/api/auth/register exists', check('src/app/api/auth/register/route.js'));
test('/api/auth/forgot-password exists', check('src/app/api/auth/forgot-password/route.js'));
test('/api/auth/reset-password exists', check('src/app/api/auth/reset-password/route.js'));
test('/api/auth/verify-email exists', check('src/app/api/auth/verify-email/route.js'));
test('/api/auth/2fa exists', check('src/app/api/auth/2fa/route.js'));
test('/api/auth/change-password exists', check('src/app/api/auth/change-password/route.js'));
test('/api/account/delete exists', check('src/app/api/account/delete/route.js'));

// === SECURITY: HEADERS ===
test('next.config.js has security headers', contains('next.config.js', 'headers()') || contains('next.config.mjs', 'headers()'));
test('Content-Security-Policy configured', contains('next.config.js', 'Content-Security-Policy') || contains('next.config.mjs', 'Content-Security-Policy'));
test('X-Frame-Options configured', contains('next.config.js', 'X-Frame-Options') || contains('next.config.mjs', 'X-Frame-Options'));
test('HSTS configured', contains('next.config.js', 'Strict-Transport-Security') || contains('next.config.mjs', 'Strict-Transport-Security'));
test('middleware.js exists (for route protection)', check('src/middleware.js') || check('middleware.js'));

// === SECURITY: RATE LIMITING ===
test('Rate limiter utility exists', check('src/lib/rateLimit.js') || check('src/lib/rate-limit.js'));
test('/api/auth/login rate-limited', contains('src/app/api/auth/login/route.js', 'rateLimit') || contains('src/app/api/auth/login/route.js', 'checkRate'));

// === SECURITY: ENV / SECRETS ===
test('.env is gitignored', contains('.gitignore', '.env'));
test('.env.example exists (safe template)', check('.env.example'));
test('No API keys in NEXT_PUBLIC_*', !contains('.env', 'NEXT_PUBLIC_GROQ') && !contains('.env', 'NEXT_PUBLIC_JWT'));

// === UI / UX ===
test('BackToTop component', check('src/components/BackToTop.js'));
test('ThemeToggle component', check('src/components/ThemeToggle.js'));
test('MobileMenu component', check('src/components/MobileMenu.js'));
test('Toast notification system', check('src/components/Toast.js'));
test('PasswordInput (show/hide)', check('src/components/PasswordInput.js'));
test('EmptyState component', check('src/components/EmptyState.js'));
test('SkipLink (a11y)', check('src/components/SkipLink.js'));
test('404 page', check('src/app/not-found.js'));
test('Global error boundary', check('src/app/error.js'));
test('Loading skeleton', check('src/app/loading.js'));

// === SEO ===
test('sitemap.js (dynamic)', check('src/app/sitemap.js'));
test('robots.js (dynamic)', check('src/app/robots.js'));
test('StructuredData (JSON-LD)', check('src/components/StructuredData.js'));
test('favicon.ico present', check('public/favicon.ico'));
test('OpenGraph image (og-image.png)', check('public/og-image.png') || check('public/og-image.jpg'));

// === PERFORMANCE ===
test('WebVitals telemetry', check('src/components/WebVitals.js'));
test('Prisma schema has indexes', contains('prisma/schema.prisma', '@@index'));

// === OUTPUT ===
console.log('\n╔══════════════════════════════════════════════════╗');
console.log('║        MEGA AUDIT — IELTS MASTER CODEBASE        ║');
console.log('╚══════════════════════════════════════════════════╝\n');

const groups = {
  'LEGAL':      results.slice(0, 7),
  'AUTH':       results.slice(7, 22),
  'HEADERS':    results.slice(22, 27),
  'RATE LIMIT': results.slice(27, 29),
  'SECRETS':    results.slice(29, 32),
  'UI/UX':      results.slice(32, 42),
  'SEO':        results.slice(42, 47),
  'PERF':       results.slice(47),
};

let pass = 0, fail = 0;
for (const [group, items] of Object.entries(groups)) {
  console.log(`\n── ${group} ──`);
  for (const r of items) {
    const icon = r.pass ? '✅' : '❌';
    console.log(`  ${icon} ${r.label}`);
    r.pass ? pass++ : fail++;
  }
}

console.log(`\n╔══════════════════════════════════════════════════╗`);
console.log(`║  TOTAL: ${pass} passed, ${fail} missing (out of ${pass+fail})`.padEnd(51) + '║');
console.log(`╚══════════════════════════════════════════════════╝\n`);

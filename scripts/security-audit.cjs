const puppeteer = require('puppeteer');

const BASE = process.argv[2] || 'http://localhost:3000';
const EMAIL = 'tirpatel007@gmail.com';
const PASS = 'Tirth@1952008';

const R = { pass: [], fail: [], warn: [], skip: [] };

function ok(cat, name, detail) {
  R.pass.push(name);
  console.log('  PASS  [' + cat + '] ' + name + (detail ? ' — ' + detail : ''));
}
function bad(cat, name, detail) {
  R.fail.push(name);
  console.log('  FAIL  [' + cat + '] ' + name + (detail ? ' — ' + detail : ''));
}
function meh(cat, name, detail) {
  R.warn.push(name);
  console.log('  WARN  [' + cat + '] ' + name + (detail ? ' — ' + detail : ''));
}
function skip(cat, name, detail) {
  R.skip.push(name);
  console.log('  SKIP  [' + cat + '] ' + name + (detail ? ' — ' + detail : ''));
}

async function go(page, path, opts) {
  try {
    var res = await page.goto(BASE + path, Object.assign({ waitUntil: 'networkidle2', timeout: 10000 }, opts || {}));
    return { ok: res ? res.status() < 400 : false, status: res ? res.status() : 0, url: page.url() };
  } catch (e) {
    return { ok: false, status: 0, url: page.url(), err: e.message };
  }
}

async function login(page) {
  await go(page, '/login');
  try {
    await page.waitForSelector('input', { timeout: 5000 });
    var inputs = await page.$$('input');
    if (inputs.length >= 2) {
      await inputs[0].click({ clickCount: 3 });
      await inputs[0].type(EMAIL);
      await inputs[1].click({ clickCount: 3 });
      await inputs[1].type(PASS);
      var btn = await page.$('button[type="submit"]') || (await page.$$('button'))[0];
      if (btn) { await btn.click(); await new Promise(function(r) { setTimeout(r, 4000); }); }
    }
  } catch (e) {}
  return page.url().includes('/dashboard');
}

async function clearAuth(page) {
  var client = await page.target().createCDPSession();
  await client.send('Network.clearBrowserCookies');
}

// ═══════════════════════════════════════
// 1. AUTH BYPASS
// ═══════════════════════════════════════
async function testAuthBypass(page) {
  console.log('\n[1] AUTHENTICATION BYPASS');
  await clearAuth(page);

  var protectedRoutes = ['/dashboard', '/leaderboard', '/practice/listening', '/mock-test'];
  for (var i = 0; i < protectedRoutes.length; i++) {
    var r = protectedRoutes[i];
    await go(page, r);
    var u = page.url();
    if (u.includes('/login') || u.includes('/register')) {
      ok('AUTH', 'Protected route ' + r + ' redirects to login');
    } else if (u.includes(r)) {
      bad('AUTH', 'Protected route ' + r + ' accessible without login!', u);
    } else {
      meh('AUTH', 'Protected route ' + r + ' redirected elsewhere', u);
    }
  }
}

// ═══════════════════════════════════════
// 2. API WITHOUT TOKEN
// ═══════════════════════════════════════
async function testAPINoToken(page) {
  console.log('\n[2] API WITHOUT TOKEN');
  await clearAuth(page);

  var apis = [
    '/api/submissions',
    '/api/submissions?examId=mock-1-reading',
    '/api/stats',
    '/api/analytics'
  ];

  for (var i = 0; i < apis.length; i++) {
    var endpoint = apis[i];
    try {
      var result = await page.evaluate(function(url) {
        return fetch(url).then(function(r) {
          return { status: r.status, text: r.statusText };
        }).catch(function(e) {
          return { status: 0, text: e.message };
        });
      }, endpoint);

      if (result.status === 401 || result.status === 403) {
        ok('API', endpoint + ' blocked — HTTP ' + result.status);
      } else if (result.status === 405) {
        ok('API', endpoint + ' method not allowed — HTTP 405 (OK, route exists)');
      } else if (result.status === 200) {
        bad('API', endpoint + ' returns 200 WITHOUT auth!');
      } else {
        meh('API', endpoint + ' — HTTP ' + result.status + ' ' + result.text);
      }
    } catch (e) {
      meh('API', endpoint + ' — error: ' + e.message);
    }
  }
}

// ═══════════════════════════════════════
// 3. SQL INJECTION
// ═══════════════════════════════════════
async function testSQLi(page) {
  console.log('\n[3] SQL INJECTION');
  await login(page);

  var payloads = [
    { url: "/practice/listening?id=1' OR '1'='1", name: "Classic OR bypass" },
    { url: "/practice/reading?id=1; DROP TABLE users;--", name: "DROP TABLE" },
    { url: "/practice/listening?id=1 UNION SELECT * FROM users--", name: "UNION SELECT" },
    { url: "/practice/listening?id=1' AND 1=1--", name: "AND boolean" },
    { url: "/mock-test/mock-test-1' OR '1'='1", name: "Mock path injection" }
  ];

  for (var i = 0; i < payloads.length; i++) {
    var p = payloads[i];
    var nav = await go(page, p.url);
    if (nav.ok) {
      var info = await page.evaluate(function() {
        var t = document.body.innerText;
        return {
          notFound: t.toLowerCase().includes('not found') || t.toLowerCase().includes('no exam'),
          error500: t.includes('Internal Server Error') || t.includes('Application error'),
          dataLeak: t.includes('password') || t.includes('secret') || t.includes('neondb'),
          hasExam: t.length > 500 && !t.toLowerCase().includes('not found')
        };
      });

      if (info.error500) {
        bad('SQLI', p.name + ' — caused 500 error (possible injection!)');
      } else if (info.dataLeak) {
        bad('SQLI', p.name + ' — DATA LEAK DETECTED!');
      } else if (info.notFound) {
        ok('SQLI', p.name + ' — safely returned "not found"');
      } else if (info.hasExam) {
        meh('SQLI', p.name + ' — loaded an exam (likely fallback, not injection)');
      } else {
        ok('SQLI', p.name + ' — no injection effect');
      }
    } else {
      ok('SQLI', p.name + ' — request blocked (HTTP ' + nav.status + ')');
    }
  }
}

// ═══════════════════════════════════════
// 4. XSS (CROSS-SITE SCRIPTING)
// ═══════════════════════════════════════
async function testXSS(page) {
  console.log('\n[4] XSS (CROSS-SITE SCRIPTING)');
  await login(page);

  // Test 1: URL parameter reflection
  var xssUrls = [
    '/?name=<script>alert(1)</script>',
    '/?search=<img src=x onerror=alert(1)>',
    '/practice/listening?id=<svg onload=alert(1)>'
  ];

  for (var i = 0; i < xssUrls.length; i++) {
    var dialogTriggered = false;
    page.once('dialog', function() { dialogTriggered = true; });
    await go(page, xssUrls[i]);
    await new Promise(function(r) { setTimeout(r, 1000); });

    if (dialogTriggered) {
      bad('XSS', 'URL param XSS triggered alert! ' + xssUrls[i]);
    } else {
      ok('XSS', 'URL param XSS blocked — ' + xssUrls[i].substring(0, 50));
    }
  }

  // Test 2: Form input XSS (register form)
  try {
    await clearAuth(page);
    await go(page, '/register');
    await page.waitForSelector('input', { timeout: 5000 });
    var inputs = await page.$$('input');
    if (inputs.length >= 2) {
      await inputs[0].type('<script>alert("xss")</script>');
      await inputs[1].type('Test@xss.com');
      if (inputs.length >= 3) await inputs[2].type('XssTest@123');

      var dialogTriggered2 = false;
      page.once('dialog', function() { dialogTriggered2 = true; });

      var btn = await page.$('button[type="submit"]') || (await page.$$('button'))[0];
      if (btn) {
        await btn.click();
        await new Promise(function(r) { setTimeout(r, 3000); });
      }

      if (dialogTriggered2) {
        bad('XSS', 'Register form XSS — alert triggered!');
      } else {
        ok('XSS', 'Register form XSS — no alert (safe)');
      }
    }
  } catch (e) {
    meh('XSS', 'Register form XSS test — ' + e.message);
  }

  // Test 3: Writing textarea XSS
  try {
    await login(page);
    await go(page, '/practice/writing?id=mock-1-writing');
    await new Promise(function(r) { setTimeout(r, 2000); });
    var textarea = await page.$('textarea');
    if (textarea) {
      await textarea.type('<script>alert("xss")</script><img src=x onerror=alert(1)>');

      var dialogTriggered3 = false;
      page.once('dialog', function() { dialogTriggered3 = true; });

      var submitBtn = await page.evaluate(function() {
        var btns = Array.from(document.querySelectorAll('button'));
        var btn = btns.find(function(b) { return b.innerText.toLowerCase().includes('submit'); });
        if (btn) { btn.click(); return true; }
        return false;
      });

      if (submitBtn) {
        await new Promise(function(r) { setTimeout(r, 5000); });
      }

      if (dialogTriggered3) {
        bad('XSS', 'Writing textarea XSS — alert triggered!');
      } else {
        ok('XSS', 'Writing textarea XSS — no alert (safe)');
      }
    } else {
      skip('XSS', 'Writing textarea not found');
    }
  } catch (e) {
    meh('XSS', 'Writing XSS test — ' + e.message);
  }
}

// ═══════════════════════════════════════
// 5. PATH TRAVERSAL & FILE EXPOSURE
// ═══════════════════════════════════════
async function testPathTraversal(page) {
  console.log('\n[5] PATH TRAVERSAL & FILE EXPOSURE');

  var paths = [
    { url: '/.env', name: '.env file', should404: true },
    { url: '/.env.local', name: '.env.local file', should404: true },
    { url: '/.git/config', name: '.git config', should404: true },
    { url: '/.git/HEAD', name: '.git HEAD', should404: true },
    { url: '/package.json', name: 'package.json', should404: true },
    { url: '/prisma/schema.prisma', name: 'Prisma schema', should404: true },
    { url: '/next.config.js', name: 'next.config.js', should404: true },
    { url: '/../../../etc/passwd', name: 'Path traversal /etc/passwd', should404: true },
    { url: '/..%2f..%2f..%2fetc%2fpasswd', name: 'Encoded path traversal', should404: true },
    { url: '/api/../../../.env', name: 'API path traversal to .env', should404: true }
  ];

  for (var i = 0; i < paths.length; i++) {
    var p = paths[i];
    var nav = await go(page, p.url);
    var bodyText = '';
    try {
      bodyText = await page.evaluate(function() { return document.body.innerText.substring(0, 200); });
    } catch (e) {}

    var leaked = bodyText.includes('DATABASE_URL') ||
                 bodyText.includes('postgresql://') ||
                 bodyText.includes('NEON') ||
                 bodyText.includes('GROQ') ||
                 bodyText.includes('prisma') ||
                 bodyText.includes('root:') ||
                 bodyText.includes('AUTH_SECRET');

    if (leaked) {
      bad('PATH', p.name + ' — SENSITIVE DATA EXPOSED!');
    } else if (nav.status === 404 || !nav.ok) {
      ok('PATH', p.name + ' — blocked (HTTP ' + nav.status + ')');
    } else if (nav.status === 200 && bodyText.length < 50) {
      ok('PATH', p.name + ' — empty response (safe)');
    } else {
      meh('PATH', p.name + ' — HTTP ' + nav.status + ', check manually');
    }
  }
}

// ═══════════════════════════════════════
// 6. SECURITY HEADERS
// ═══════════════════════════════════════
async function testHeaders(page) {
  console.log('\n[6] SECURITY HEADERS');

  var res = await page.goto(BASE + '/', { waitUntil: 'networkidle2', timeout: 10000 });
  if (!res) { meh('HEADERS', 'Could not load page'); return; }

  var headers = res.headers();

  var required = [
    { name: 'x-content-type-options', expected: 'nosniff' },
    { name: 'x-frame-options', expected: 'DENY' },
    { name: 'strict-transport-security', expected: 'max-age=' },
    { name: 'referrer-policy', expected: 'strict' },
    { name: 'permissions-policy', expected: 'camera' },
    { name: 'x-xss-protection', expected: '1' },
    { name: 'x-dns-prefetch-control', expected: 'on' }
  ];

  for (var i = 0; i < required.length; i++) {
    var h = required[i];
    var val = headers[h.name] || '';
    if (val.includes(h.expected)) {
      ok('HEADERS', h.name + ': ' + val);
    } else if (val) {
      meh('HEADERS', h.name + ': ' + val + ' (expected ' + h.expected + ')');
    } else {
      bad('HEADERS', h.name + ' — MISSING!');
    }
  }

  // Check for dangerous headers
  var server = headers['server'] || '';
  if (server) {
    meh('HEADERS', 'Server header exposed: ' + server + ' (consider hiding)');
  } else {
    ok('HEADERS', 'Server header hidden');
  }

  var powered = headers['x-powered-by'] || '';
  if (powered) {
    bad('HEADERS', 'X-Powered-By exposed: ' + powered);
  } else {
    ok('HEADERS', 'X-Powered-By hidden');
  }
}

// ═══════════════════════════════════════
// 7. CORS
// ═══════════════════════════════════════
async function testCORS(page) {
  console.log('\n[7] CORS (CROSS-ORIGIN)');

  var corsResult = await page.evaluate(function(baseUrl) {
    return fetch(baseUrl + '/api/submissions', {
      method: 'GET',
      headers: { 'Origin': 'https://evil-attacker.com' }
    }).then(function(r) {
      return {
        status: r.status,
        cors: r.headers.get('access-control-allow-origin') || 'none'
      };
    }).catch(function(e) {
      return { status: 0, cors: 'blocked', err: e.message };
    });
  }, BASE);

  if (corsResult.cors === '*' || corsResult.cors.includes('evil-attacker')) {
    bad('CORS', 'CORS allows any origin! ' + corsResult.cors);
  } else if (corsResult.cors === 'none' || corsResult.cors === 'blocked') {
    ok('CORS', 'CORS restricted — origin not allowed');
  } else {
    meh('CORS', 'CORS header: ' + corsResult.cors);
  }
}

// ═══════════════════════════════════════
// 8. IDOR (Insecure Direct Object Reference)
// ═══════════════════════════════════════
async function testIDOR(page) {
  console.log('\n[8] IDOR (DATA ISOLATION)');
  await login(page);

  // Try accessing submissions with random IDs
  var fakeIds = [
    '00000000-0000-0000-0000-000000000000',
    '99999999-9999-9999-9999-999999999999',
    '1', '999', 'admin', 'undefined', 'null'
  ];

  for (var i = 0; i < fakeIds.length; i++) {
    var id = fakeIds[i];
    try {
      var result = await page.evaluate(function(uid) {
        return fetch('/api/submissions/' + uid).then(function(r) {
          return r.json().then(function(d) {
            return { status: r.status, hasData: !!d && Object.keys(d).length > 0 };
          }).catch(function() {
            return { status: r.status, hasData: false };
          });
        }).catch(function() {
          return { status: 0, hasData: false };
        });
      }, id);

      if (result.status === 401 || result.status === 403 || result.status === 404) {
        ok('IDOR', 'Fake ID ' + id + ' — blocked (HTTP ' + result.status + ')');
      } else if (result.hasData && result.status === 200) {
        bad('IDOR', 'Fake ID ' + id + ' — returned data! Possible IDOR!');
      } else {
        ok('IDOR', 'Fake ID ' + id + ' — no data leaked (HTTP ' + result.status + ')');
      }
    } catch (e) {
      meh('IDOR', 'Fake ID ' + id + ' — ' + e.message);
    }
  }
}

// ═══════════════════════════════════════
// 9. SESSION SECURITY
// ═══════════════════════════════════════
async function testSession(page) {
  console.log('\n[9] SESSION SECURITY');
  await login(page);

  // Check cookie attributes
  var cookies = await page.cookies();
  var sessionCookie = cookies.find(function(c) { return c.name.includes('session-token'); });

  if (!sessionCookie) {
    meh('SESSION', 'No session cookie found (may use different auth method)');
    return;
  }

  if (sessionCookie.httpOnly) {
    ok('SESSION', 'Session cookie is HttpOnly (JS cannot read it)');
  } else {
    bad('SESSION', 'Session cookie NOT HttpOnly — XSS can steal it!');
  }

  if (sessionCookie.secure) {
    ok('SESSION', 'Session cookie is Secure (HTTPS only)');
  } else {
    meh('SESSION', 'Session cookie NOT Secure (OK on localhost, fix for production)');
  }

  if (sessionCookie.sameSite === 'Lax' || sessionCookie.sameSite === 'Strict') {
    ok('SESSION', 'SameSite=' + sessionCookie.sameSite + ' (CSRF protected)');
  } else {
    bad('SESSION', 'SameSite not set — vulnerable to CSRF!');
  }

  // Test session after logout
  var tokenValue = sessionCookie.value;
  await go(page, '/');
  var logoutClicked = await page.evaluate(function() {
    var els = Array.from(document.querySelectorAll('a, button'));
    var el = els.find(function(e) {
      var t = e.innerText.toLowerCase();
      return t.includes('logout') || t.includes('sign out') || t.includes('log out');
    });
    if (el) { el.click(); return true; }
    return false;
  });

  if (logoutClicked) {
    await new Promise(function(r) { setTimeout(r, 3000); });

    // Try using old token
    var oldTokenWorks = await page.evaluate(function(oldToken) {
      document.cookie = 'authjs.session-token=' + oldToken + '; path=/';
      return fetch('/api/submissions').then(function(r) { return r.status; }).catch(function() { return 0; });
    }, tokenValue);

    if (oldTokenWorks === 401 || oldTokenWorks === 403) {
      ok('SESSION', 'Old session token invalidated after logout');
    } else if (oldTokenWorks === 200) {
      bad('SESSION', 'Old session token STILL WORKS after logout!');
    } else {
      meh('SESSION', 'Old token test — HTTP ' + oldTokenWorks);
    }
  }
}

// ═══════════════════════════════════════
// 10. BRUTE FORCE (Light check)
// ═══════════════════════════════════════
async function testBruteForce(page) {
  console.log('\n[10] BRUTE FORCE (light check)');
  await clearAuth(page);

  var blocked = false;
  var lastStatus = 0;

  for (var i = 0; i < 10; i++) {
    try {
      var result = await page.evaluate(function(email, attempt) {
        return fetch('/api/auth/callback/credentials', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email, password: 'wrong' + attempt })
        }).then(function(r) { return r.status; }).catch(function() { return 0; });
      }, EMAIL, i);
      lastStatus = result;

      if (result === 429 || result === 403) {
        blocked = true;
        break;
      }
    } catch (e) {}
    await new Promise(function(r) { setTimeout(r, 500); });
  }

  if (blocked) {
    ok('BRUTE', 'Rate limited after ' + i + ' attempts (HTTP ' + lastStatus + ')');
  } else {
    meh('BRUTE', '10 failed logins not rate-limited (HTTP ' + lastStatus + ') — consider adding rate limiting');
  }
}

// ═══════════════════════════════════════
// REPORT
// ═══════════════════════════════════════
function report() {
  var total = R.pass.length + R.fail.length + R.warn.length + R.skip.length;
  console.log('\n');
  console.log('╔══════════════════════════════════════════════════════╗');
  console.log('║       IELTS MASTER — SECURITY AUDIT REPORT          ║');
  console.log('╠══════════════════════════════════════════════════════╣');
  console.log('║  PASS:   ' + String(R.pass.length).padStart(3) + '                                      ║');
  console.log('║  FAIL:   ' + String(R.fail.length).padStart(3) + '                                      ║');
  console.log('║  WARN:   ' + String(R.warn.length).padStart(3) + '                                      ║');
  console.log('║  SKIP:   ' + String(R.skip.length).padStart(3) + '                                      ║');
  console.log('║  TOTAL:  ' + String(total).padStart(3) + '                                      ║');
  console.log('╚══════════════════════════════════════════════════════╝');

  if (R.fail.length > 0) {
    console.log('\n  CRITICAL FAILURES:');
    R.fail.forEach(function(f, i) { console.log('    ' + (i+1) + '. ' + f); });
  }
  if (R.warn.length > 0) {
    console.log('\n  WARNINGS:');
    R.warn.forEach(function(w, i) { console.log('    ' + (i+1) + '. ' + w); });
  }
  console.log('\n  ' + (R.fail.length === 0 ? 'SHIELD ALL SECURITY CHECKS PASSED!' : 'ALERT FIX FAILURES IMMEDIATELY'));
}

// ═══════════════════════════════════════
// MAIN
// ═══════════════════════════════════════
(async function() {
  console.log('╔══════════════════════════════════════════════════════╗');
  console.log('║     IELTS MASTER — SECURITY AUDIT STARTING          ║');
  console.log('║     Target: ' + BASE);
  console.log('╚══════════════════════════════════════════════════════╝');

  var browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1280, height: 800 }
  });
  var page = await browser.newPage();
  page.setDefaultTimeout(10000);

  try {
    await testAuthBypass(page);
    await testAPINoToken(page);
    await testSQLi(page);
    await testXSS(page);
    await testPathTraversal(page);
    await testHeaders(page);
    await testCORS(page);
    await testIDOR(page);
    await testSession(page);
    await testBruteForce(page);
  } catch (err) {
    console.error('\nFATAL:', err.message);
  }

  report();
  await browser.close();
  process.exit(R.fail.length > 0 ? 1 : 0);
})();

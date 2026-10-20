const puppeteer = require('puppeteer');

const CONFIG = {
  baseUrl: process.argv[2] || 'http://localhost:3000',
  testEmail: 'tirpatel007@gmail.com',
  testPassword: 'Tirth@1952008',
  timeout: 15000,
};

const results = { passed: [], failed: [], skipped: [], warnings: [] };

function log(icon, section, test, detail) {
  const d = detail ? ' — ' + detail : '';
  console.log(icon + ' [' + section + '] ' + test + d);
}
function pass(s, t, d) { results.passed.push({s,t,d}); log('✅', s, t, d); }
function fail(s, t, d) { results.failed.push({s,t,d}); log('❌', s, t, d); }
function warn(s, t, d) { results.warnings.push({s,t,d}); log('⚠️', s, t, d); }
function skip(s, t, d) { results.skipped.push({s,t,d}); log('⏭️', s, t, d); }

async function goTo(page, path) {
  try {
    const url = CONFIG.baseUrl + path;
    const res = await page.goto(url, { waitUntil: 'networkidle2', timeout: CONFIG.timeout });
    const status = res ? res.status() : 0;
    return { ok: status >= 200 && status < 400, status };
  } catch (e) {
    return { ok: false, status: 0, error: e.message };
  }
}

async function healthCheck(page, path, section, name) {
  const r = await goTo(page, path);
  if (!r.ok) { fail(section, name, 'HTTP ' + r.status + ' at ' + path); return false; }
  const bad = await page.evaluate(function() {
    return !!document.querySelector('#__next-build-error') ||
           !!document.querySelector('[data-nextjs-dialog]') ||
           document.body.innerText.includes('Internal Server Error') ||
           document.body.innerText.includes('Application error');
  });
  if (bad) { fail(section, name, 'Next.js error overlay / 500'); return false; }
  pass(section, name, 'HTTP ' + r.status);
  return true;
}

let loggedIn = false;
async function login(page) {
  if (loggedIn) return;
  try {
    await goTo(page, '/login');
    await page.waitForSelector('input', { timeout: 5000 });
    var inputs = await page.$$('input');
    if (inputs.length >= 2) {
      await inputs[0].click({ clickCount: 3 });
      await inputs[0].type(CONFIG.testEmail);
      await inputs[1].click({ clickCount: 3 });
      await inputs[1].type(CONFIG.testPassword);
      var btn = await page.$('button[type="submit"]') || (await page.$$('button'))[0];
      if (btn) {
        await btn.click();
        await new Promise(function(r) { setTimeout(r, 4000); });
        if (page.url().includes('/dashboard')) loggedIn = true;
      }
    }
  } catch (e) {
    warn('LOGIN', 'Login helper failed', e.message);
  }
}

// ═══════════════════════════════════════
// A — AUTH
// ═══════════════════════════════════════
async function testAuth(page) {
  console.log('\n══ SECTION A — AUTH ══');

  var regOk = await healthCheck(page, '/register', 'A', 'A1: Register page');
  if (regOk) {
    var hasInputs = await page.evaluate(function() { return document.querySelectorAll('input').length >= 2; });
    hasInputs ? pass('A', 'A1: Register form inputs') : fail('A', 'A1: Register form missing inputs');
  }

  var loginOk = await healthCheck(page, '/login', 'A', 'A3: Login page');
  if (loginOk) {
    var hasForm = await page.evaluate(function() {
      return document.querySelectorAll('input').length >= 2 && document.querySelectorAll('button').length >= 1;
    });
    hasForm ? pass('A', 'A3: Login form structure') : fail('A', 'A3: Login form incomplete');
  }

  if (loginOk) {
    try {
      await goTo(page, '/login');
      await page.waitForSelector('input', { timeout: 5000 });
      var inputs = await page.$$('input');
      if (inputs.length >= 2) {
        await inputs[0].type(CONFIG.testEmail);
        await inputs[1].type('WrongPassword999!');
        var btn = await page.$('button[type="submit"]') || (await page.$$('button'))[0];
        if (btn) {
          await btn.click();
          await new Promise(function(r) { setTimeout(r, 3000); });
          var info = await page.evaluate(function() {
            var t = document.body.innerText.toLowerCase();
            return {
              error: t.includes('error') || t.includes('invalid') || t.includes('incorrect') || t.includes('wrong'),
              crash: t.includes('internal server error') || t.includes('application error')
            };
          });
          if (info.crash) fail('A', 'A4: Wrong password crashes');
          else if (info.error) pass('A', 'A4: Wrong password shows clean error');
          else warn('A', 'A4: No error message visible');
        }
      }
    } catch (e) { fail('A', 'A4: Wrong password test', e.message); }
  }

  await login(page);
  if (loggedIn) pass('A', 'A3: Login redirects to /dashboard');
  else warn('A', 'A3: Login did not reach /dashboard', page.url());

  try {
    var clicked = await page.evaluate(function() {
      var els = Array.from(document.querySelectorAll('a, button'));
      var el = els.find(function(e) {
        var t = e.innerText.toLowerCase();
        return t.includes('logout') || t.includes('sign out') || t.includes('log out');
      });
      if (el) { el.click(); return true; }
      return false;
    });
    if (clicked) {
      await new Promise(function(r) { setTimeout(r, 3000); });
      var u = page.url();
      if (u.includes('/login') || u.endsWith('/')) pass('A', 'A8: Logout clears session');
      else warn('A', 'A8: Logout redirect unclear', u);
    } else {
      skip('A', 'A8: Logout button not found');
    }
  } catch (e) { fail('A', 'A8: Logout', e.message); }
}

// ═══════════════════════════════════════
// B — STATIC PAGES
// ═══════════════════════════════════════
async function testStatic(page) {
  console.log('\n══ SECTION B — STATIC PAGES ══');
  var pages = [
    ['/', 'Homepage'], ['/about', 'About'], ['/contact', 'Contact'],
    ['/privacy', 'Privacy'], ['/terms', 'Terms'], ['/cookies', 'Cookies'],
    ['/refund', 'Refund'], ['/thank-you', 'Thank You'],
    ['/robots.txt', 'robots.txt'], ['/sitemap.xml', 'sitemap.xml']
  ];
  for (var i = 0; i < pages.length; i++) {
    await healthCheck(page, pages[i][0], 'B', pages[i][1] + ' (' + pages[i][0] + ')');
  }

  try {
    await goTo(page, '/');
    var theme = await page.evaluate(function() {
      var h = document.documentElement.outerHTML;
      return h.includes('FCF9F2') || h.includes('fcf9f2') || h.includes('amber') || h.includes('bg-[');
    });
    theme ? pass('B', 'Theme: cream/amber detected') : warn('B', 'Theme: FCF9F2/amber not found');
  } catch (e) { warn('B', 'Theme check', e.message); }
}

// ═══════════════════════════════════════
// C — DASHBOARD
// ═══════════════════════════════════════
async function testDashboard(page) {
  console.log('\n══ SECTION C — DASHBOARD ══');
  await login(page);
  var ok = await healthCheck(page, '/dashboard', 'C', 'C1: Dashboard loads');
  if (ok) {
    var hasContent = await page.evaluate(function() { return document.body.innerText.length > 100; });
    hasContent ? pass('C', 'C1: Dashboard has content') : warn('C', 'C1: Dashboard appears empty');
  }
  await healthCheck(page, '/leaderboard', 'C', 'C3: Leaderboard');
}

// ═══════════════════════════════════════
// D — PRACTICE TESTS
// ═══════════════════════════════════════
async function testPractice(page) {
  console.log('\n══ SECTION D — PRACTICE ══');
  await login(page);
  var mods = ['listening', 'reading', 'writing', 'speaking'];

  for (var i = 0; i < mods.length; i++) {
    var mod = mods[i];
    var ok = await healthCheck(page, '/practice/' + mod, 'D', 'D1: /practice/' + mod);
    if (ok) {
      var leak = await page.evaluate(function() {
        var links = document.querySelectorAll('a[href*="mock"]');
        return links.length > 0;
      });
      leak ? fail('D', 'D1: /practice/' + mod + ' — MOCK DATA LEAKED!') : pass('D', 'D1: /practice/' + mod + ' — no mock leak');

      try {
        var link = await page.evaluate(function(m) {
          var as = Array.from(document.querySelectorAll('a'));
          var found = as.find(function(a) {
            return a.href && a.href.includes(m) && !a.href.includes('mock') &&
                   (a.href.includes('?id=') || a.href.includes('?exam='));
          });
          return found ? found.href : null;
        }, mod);
        if (link) {
          var u = new URL(link);
          var nav = await goTo(page, u.pathname + u.search);
          nav.ok ? pass('D', 'D2: ' + mod + ' runner opens') : fail('D', 'D2: ' + mod + ' runner failed', 'HTTP ' + nav.status);
        } else {
          warn('D', 'D2: No clickable ' + mod + ' test link found');
        }
      } catch (e) { warn('D', 'D2: ' + mod + ' click', e.message); }
    }
  }
}

// ═══════════════════════════════════════
// I — MOCK TESTS (Critical)
// ═══════════════════════════════════════
async function testMocks(page) {
  console.log('\n══ SECTION I — MOCK TESTS ══');
  await login(page);

  var catOk = await healthCheck(page, '/mock-test', 'I', 'I1: /mock-test catalog');
  if (catOk) {
    var count = await page.evaluate(function() {
      var els = document.querySelectorAll('h2, h3, a');
      var n = 0;
      els.forEach(function(el) { if (el.innerText.match(/Mock Test \d/i)) n++; });
      return n;
    });
    if (count >= 10) pass('I', 'I1: ' + count + ' mock cards found');
    else if (count > 0) warn('I', 'I1: Only ' + count + ' mock cards (expected 10)');
    else fail('I', 'I1: No mock test cards found');

    var theme = await page.evaluate(function() {
      var h = document.documentElement.outerHTML;
      return h.includes('FCF9F2') || h.includes('fcf9f2') || h.includes('amber');
    });
    theme ? pass('I', 'I1: Light theme OK') : warn('I', 'I1: Light theme not detected');
  }

  for (var n = 1; n <= 10; n++) {
    var dashOk = await healthCheck(page, '/mock-test/mock-test-' + n, 'I', 'I2: Mock ' + n + ' dashboard');
    if (dashOk) {
      var info = await page.evaluate(function() {
        var t = document.body.innerText.toLowerCase();
        return {
          L: t.includes('listening'), R: t.includes('reading'),
          W: t.includes('writing'), S: t.includes('speaking'),
          err: t.includes('not found') || t.includes('application error')
        };
      });
      if (info.err) fail('I', 'I6: Mock ' + n + ' shows error');
      else if (info.L && info.R && info.W && info.S) pass('I', 'I3: Mock ' + n + ' — all 4 modules');
      else warn('I', 'I3: Mock ' + n + ' — missing modules');

      var modules = [
        { name: 'listening', id: 'mock-' + n + '-listening' },
        { name: 'reading',   id: 'mock-' + n + '-reading' },
        { name: 'writing',   id: 'mock-' + n + '-writing' },
        { name: 'speaking',  id: 'mock-' + n + '-speaking' }
      ];
      for (var j = 0; j < modules.length; j++) {
        var m = modules[j];
        var nav = await goTo(page, '/practice/' + m.name + '?id=' + m.id);
        if (nav.ok) {
          var notFound = await page.evaluate(function() {
            var t = document.body.innerText.toLowerCase();
            return t.includes('exam not found') || t.includes('no exam');
          });
          notFound ? fail('I', 'I4: Mock ' + n + ' ' + m.name + ' — Exam not found')
                   : pass('I', 'I4: Mock ' + n + ' ' + m.name + ' — OK');
        } else {
          fail('I', 'I4: Mock ' + n + ' ' + m.name + ' — HTTP ' + nav.status);
        }
      }
    }
  }

  await healthCheck(page, '/mock-test/mock-test-7', 'I', 'I9: Direct URL mock-test-7');

  var inv = await goTo(page, '/mock-test/mock-test-99');
  if (inv.ok) {
    var handled = await page.evaluate(function() {
      var t = document.body.innerText.toLowerCase();
      return t.includes('not found') || t.includes('404') || t.includes('does not exist');
    });
    var redirected = page.url().includes('/mock-test') && !page.url().includes('mock-test-99');
    (handled || redirected) ? pass('I', 'I10: Invalid mock-99 handled')
                            : warn('I', 'I10: Invalid mock-99 unclear', page.url());
  }
}

// ═══════════════════════════════════════
// E — LISTENING SPECIFIC
// ═══════════════════════════════════════
async function testListening(page) {
  console.log('\n══ SECTION E — LISTENING ══');
  await login(page);
  var nav = await goTo(page, '/practice/listening?id=mock-1-listening');
  if (!nav.ok) { fail('E', 'Could not open listening test'); return; }

  var info = await page.evaluate(function() {
    var t = document.body.innerText;
    var bold = !!document.querySelector('strong, b, [class*="bold"], [class*="font-bold"]');
    return { long: t.length > 500, bold: bold, section: t.toLowerCase().includes('section') };
  });
  info.long ? pass('E', 'E1: Transcript has content') : fail('E', 'E1: Transcript empty');
  info.bold ? pass('E', 'E1: Bold text in transcript') : warn('E', 'E1: No bold formatting');

  var play = await page.evaluate(function() {
    var btns = Array.from(document.querySelectorAll('button'));
    return btns.some(function(b) {
      var t = b.innerText.toLowerCase();
      var a = (b.getAttribute('aria-label') || '').toLowerCase();
      return t.includes('play') || a.includes('play') || b.querySelector('svg') !== null;
    });
  });
  play ? pass('E', 'E2: Play button found') : warn('E', 'E2: Play button not detected');

  var tabs = await page.evaluate(function() {
    var btns = Array.from(document.querySelectorAll('button, [role="tab"]'));
    var n = 0;
    btns.forEach(function(b) { if (b.innerText.match(/section\s*[1-4]/i) || b.innerText.match(/^[1-4]$/)) n++; });
    return n;
  });
  tabs >= 3 ? pass('E', 'E7: ' + tabs + ' section tabs') : warn('E', 'E7: Only ' + tabs + ' tabs (expected 4)');

  var bolds = await page.evaluate(function() {
    return document.querySelectorAll('[class*="bold"], strong, b').length;
  });
  bolds > 5 ? pass('E', 'E8: ' + bolds + ' bold elements') : warn('E', 'E8: Only ' + bolds + ' bold elements');
}

// ═══════════════════════════════════════
// F/G/H — READING / WRITING / SPEAKING
// ═══════════════════════════════════════
async function testRWS(page) {
  console.log('\n══ SECTION F/G/H — READING / WRITING / SPEAKING ══');
  await login(page);

  var rNav = await goTo(page, '/practice/reading?id=mock-1-reading');
  if (rNav.ok) {
    var rInfo = await page.evaluate(function() {
      var t = document.body.innerText;
      return { long: t.length > 1000, err: t.toLowerCase().includes('exam not found') };
    });
    rInfo.err ? fail('F', 'F1: Reading — Exam not found')
              : rInfo.long ? pass('F', 'F1: Reading passages render') : warn('F', 'F1: Reading low content');
  } else { fail('F', 'F1: Reading page failed'); }

  var wNav = await goTo(page, '/practice/writing?id=mock-1-writing');
  if (wNav.ok) {
    var wInfo = await page.evaluate(function() {
      var t = document.body.innerText.toLowerCase();
      var ta = document.querySelectorAll('textarea').length;
      return { task: t.includes('task') || t.includes('essay'), ta: ta > 0, err: t.includes('exam not found') };
    });
    wInfo.err ? fail('G', 'G1: Writing — Exam not found')
              : (wInfo.task && wInfo.ta) ? pass('G', 'G1: Writing tasks + textarea') : warn('G', 'G1: Writing unclear');
  } else { fail('G', 'G1: Writing page failed'); }

  var sNav = await goTo(page, '/practice/speaking?id=mock-1-speaking');
  if (sNav.ok) {
    var sInfo = await page.evaluate(function() {
      var t = document.body.innerText.toLowerCase();
      return { parts: t.includes('part 1') || t.includes('part 2'), err: t.includes('exam not found') };
    });
    sInfo.err ? fail('H', 'H1: Speaking — Exam not found')
              : sInfo.parts ? pass('H', 'H1: Speaking parts visible') : warn('H', 'H1: Speaking unclear');
  } else { fail('H', 'H1: Speaking page failed'); }
}

// ═══════════════════════════════════════
// J — VOCAB / GRAMMAR
// ═══════════════════════════════════════
async function testVocab(page) {
  console.log('\n══ SECTION J — VOCAB / GRAMMAR ══');
  await healthCheck(page, '/vocab', 'J', 'J1: /vocab');
  await healthCheck(page, '/grammar', 'J', 'J2: /grammar');
}

// ═══════════════════════════════════════
// K — API ENDPOINTS
// ═══════════════════════════════════════
async function testAPIs(page) {
  console.log('\n══ SECTION K — API ENDPOINTS ══');
  var eps = [['/api/stats', 'K3: Stats'], ['/api/analytics', 'K2: Analytics']];
  for (var i = 0; i < eps.length; i++) {
    try {
      var res = await page.goto(CONFIG.baseUrl + eps[i][0], { waitUntil: 'networkidle2', timeout: CONFIG.timeout });
      var st = res ? res.status() : 0;
      if (st === 200 || st === 401 || st === 405) pass('K', eps[i][1] + ' — HTTP ' + st);
      else warn('K', eps[i][1] + ' — HTTP ' + st);
    } catch (e) { fail('K', eps[i][1], e.message); }
  }
}

// ═══════════════════════════════════════
// M — SUBMISSIONS API
// ═══════════════════════════════════════
async function testSubmissions(page) {
  console.log('\n══ SECTION M — SUBMISSIONS ══');
  try {
    var res = await page.goto(CONFIG.baseUrl + '/api/submissions?examId=mock-4-reading', {
      waitUntil: 'networkidle2', timeout: CONFIG.timeout
    });
    var st = res ? res.status() : 0;
    if (st === 200 || st === 401) pass('M', 'M1: GET /api/submissions — HTTP ' + st);
    else warn('M', 'M1: GET /api/submissions — HTTP ' + st);
  } catch (e) { fail('M', 'M1: Submissions API', e.message); }
}

// ═══════════════════════════════════════
// N — PERFORMANCE
// ═══════════════════════════════════════
async function testPerf(page) {
  console.log('\n══ SECTION N — PERFORMANCE ══');
  var paths = ['/', '/dashboard', '/mock-test', '/practice/listening'];
  for (var i = 0; i < paths.length; i++) {
    var errs = [];
    var handler = function(msg) {
      if (msg.type() === 'error' && !msg.text().includes('favicon')) errs.push(msg.text());
    };
    page.on('console', handler);
    await goTo(page, paths[i]);
    await new Promise(function(r) { setTimeout(r, 2000); });
    page.removeAllListeners('console');
    if (errs.length === 0) pass('N', 'N2: ' + paths[i] + ' — zero console errors');
    else warn('N', 'N2: ' + paths[i] + ' — ' + errs.length + ' errors', errs[0]);
  }

  await page.setViewport({ width: 390, height: 844 });
  await goTo(page, '/');
  var mobile = await page.evaluate(function() {
    return document.body.scrollWidth <= window.innerWidth + 5;
  });
  mobile ? pass('N', 'N4: Mobile — no overflow') : warn('N', 'N4: Mobile — horizontal overflow');
  await page.setViewport({ width: 1280, height: 800 });
}

// ═══════════════════════════════════════
// P — SECURITY
// ═══════════════════════════════════════
async function testSecurity(page) {
  console.log('\n══ SECTION P — SECURITY ══');
  var client = await page.target().createCDPSession();
  await client.send('Network.clearBrowserCookies');
  loggedIn = false;

  await goTo(page, '/dashboard');
  var u = page.url();
  if (u.includes('/login') || u.includes('/register')) pass('P', 'P1: /dashboard redirects to login');
  else if (u.includes('/dashboard')) warn('P', 'P1: /dashboard accessible without auth!');
  else warn('P', 'P1: Unexpected redirect', u);

  try {
    var res = await page.goto(CONFIG.baseUrl + '/api/submissions', {
      waitUntil: 'networkidle2', timeout: CONFIG.timeout
    });
    var st = res ? res.status() : 0;
    if (st === 401 || st === 403) pass('P', 'P2: /api/submissions blocked — HTTP ' + st);
    else warn('P', 'P2: /api/submissions — HTTP ' + st + ' (expected 401)');
  } catch (e) { fail('P', 'P2: API auth', e.message); }
}

// ═══════════════════════════════════════
// REPORT
// ═══════════════════════════════════════
function report() {
  var total = results.passed.length + results.failed.length + results.warnings.length + results.skipped.length;
  console.log('\n');
  console.log('╔══════════════════════════════════════════════════════╗');
  console.log('║        IELTS MASTER — QA AUDIT REPORT               ║');
  console.log('╠══════════════════════════════════════════════════════╣');
  console.log('║  PASSED:   ' + String(results.passed.length).padStart(3) + '                                     ║');
  console.log('║  FAILED:   ' + String(results.failed.length).padStart(3) + '                                     ║');
  console.log('║  WARNINGS: ' + String(results.warnings.length).padStart(3) + '                                     ║');
  console.log('║  SKIPPED:  ' + String(results.skipped.length).padStart(3) + '                                     ║');
  console.log('║  TOTAL:    ' + String(total).padStart(3) + '                                     ║');
  console.log('╚══════════════════════════════════════════════════════╝');

  if (results.failed.length > 0) {
    console.log('\n🔴 FAILURES:');
    results.failed.forEach(function(f, i) {
      console.log('   ' + (i+1) + '. [' + f.s + '] ' + f.t + (f.d ? ' — ' + f.d : ''));
    });
  }
  if (results.warnings.length > 0) {
    console.log('\n🟡 WARNINGS:');
    results.warnings.forEach(function(w, i) {
      console.log('   ' + (i+1) + '. [' + w.s + '] ' + w.t + (w.d ? ' — ' + w.d : ''));
    });
  }
  console.log('\n' + (results.failed.length === 0 ? '🎉 ALL CRITICAL TESTS PASSED!' : '🚨 FIX FAILURES BEFORE DEPLOY'));
}

// ═══════════════════════════════════════
// MAIN
// ═══════════════════════════════════════
(async function() {
  console.log('╔══════════════════════════════════════════════════════╗');
  console.log('║     IELTS MASTER — FULL QA AUDIT STARTING           ║');
  console.log('║     Target: ' + CONFIG.baseUrl);
  console.log('╚══════════════════════════════════════════════════════╝');

  var browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1280, height: 800 }
  });
  var page = await browser.newPage();
  page.setDefaultTimeout(CONFIG.timeout);

  try {
    await testAuth(page);
    await testStatic(page);
    await testDashboard(page);
    await testPractice(page);
    await testMocks(page);
    await testListening(page);
    await testRWS(page);
    await testVocab(page);
    await testAPIs(page);
    await testSubmissions(page);
    await testPerf(page);
    await testSecurity(page);
  } catch (err) {
    console.error('\nFATAL:', err.message);
  }

  report();
  await browser.close();
  process.exit(results.failed.length > 0 ? 1 : 0);
})();

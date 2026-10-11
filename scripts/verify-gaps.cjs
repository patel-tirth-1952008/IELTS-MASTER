const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) results = results.concat(walk(file));
    else results.push(file);
  });
  return results;
}

console.log('\n========================================');
console.log('--- AUDIT REPORT FOR 6 LIKELY GAPS ---');
console.log('========================================\n');

// 1. API routes rate limits & auth guards
const apiFiles = walk('src/app/api');
console.log('1. API ROUTES AUDIT (' + apiFiles.length + ' files found):');
apiFiles.forEach(f => {
  const code = fs.readFileSync(f, 'utf8');
  const hasAuth = code.includes('requireAuth') || code.includes('requireAdmin') || code.includes('getSession') || code.includes('verifyAuth');
  const hasRate = code.includes('rateLimit') || code.includes('applyRateLimit') || code.includes('checkRateLimit');
  const hasCap = code.includes('maxBodySize') || code.includes('content-length') || code.includes('512') || code.includes('slice') || code.includes('substring') || code.includes('length >');
  const rel = path.relative(process.cwd(), f).replace(/\\/g, '/');
  console.log(' - ' + rel + ' | AuthGuarded: ' + hasAuth + ' | RateLimited: ' + hasRate + ' | SizeCapped: ' + hasCap);
});

// 2. Client components window leaking
const componentFiles = walk('src/components');
console.log('\n2. CLIENT COMPONENTS WINDOW LEAKS:');
let leaks = 0;
componentFiles.forEach(f => {
  const code = fs.readFileSync(f, 'utf8');
  if (code.includes('window.__IELTS') || code.includes('window.user') || code.includes('window.session')) {
    console.log(' [ALERT] Window leak found in: ' + f);
    leaks++;
  }
});
console.log(' Checked ' + componentFiles.length + ' components for window session leaks: ' + (leaks === 0 ? 'NONE detected ✅' : leaks + ' found ❌'));

// 3. Page metadata & canonical URLs
const pageFiles = walk('src/app').filter(f => f.endsWith('page.js') || f.endsWith('layout.js'));
console.log('\n3. PAGE METADATA & CANONICAL URLS (' + pageFiles.length + ' page/layout files):');
pageFiles.forEach(f => {
  const code = fs.readFileSync(f, 'utf8');
  const hasMeta = code.includes('export const metadata') || code.includes('generateMetadata') || code.includes('title:');
  const rel = path.relative(process.cwd(), f).replace(/\\/g, '/');
  console.log(' - ' + rel + ' | Metadata/Title: ' + hasMeta);
});
console.log('\n========================================\n');

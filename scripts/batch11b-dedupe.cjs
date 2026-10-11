const fs = require('fs');
const path = require('path');

function patch(p) {
  let c = fs.readFileSync(p, 'utf8');
  const original = c;

  // Remove DUPLICATE methodGuard block that sits immediately after the global quota block
  // Pattern: after globalQ check closing brace, a second "const methodBlock = methodGuard..."
  c = c.replace(
    /(\/\* BATCH11_AI_GUARDS \*\/\s*const methodBlock = methodGuard\(req, \['POST'\]\);\s*if \(methodBlock\) return methodBlock;\s*\/\/ Global \+ per-user AI cost caps\s*const globalQ = await checkGlobalAIQuota\(1000\);\s*if \(!globalQ\.allowed\) \{\s*return NextResponse\.json\(\{ error: 'AI service busy\. Try again later\.' \}, \{ status: 503 \}\);\s*\}\s*)\s*const methodBlock = methodGuard\(req, \['POST'\]\);\s*if \(methodBlock\) return methodBlock;\s*/g,
    '$1'
  );

  // Fallback: any consecutive duplicate methodBlock pair → keep one
  c = c.replace(
    /const methodBlock = methodGuard\(req, \['POST'\]\);\s*if \(methodBlock\) return methodBlock;\s*const methodBlock = methodGuard\(req, \['POST'\]\);\s*if \(methodBlock\) return methodBlock;/g,
    `const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;`
  );

  if (c === original) {
    console.log('⚠️  No change (pattern miss):', p);
    // Last-resort line-based dedupe of "const methodBlock"
    const lines = c.split('\n');
    let seen = false;
    const out = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^\s*const methodBlock = methodGuard\(req, \['POST'\]\);\s*$/.test(line)) {
        if (seen) {
          // skip this line + following "if (methodBlock) return methodBlock;"
          if (i + 1 < lines.length && /if \(methodBlock\) return methodBlock;/.test(lines[i + 1])) {
            i++;
          }
          continue;
        }
        seen = true;
      }
      out.push(line);
    }
    c = out.join('\n');
  }

  fs.writeFileSync(p, c, 'utf8');
  console.log('✅ Fixed', p);
}

const targets = [
  'src/app/api/grammar-check/route.js',
  'src/app/api/score/writing/route.js',
  'src/app/api/score/speaking/route.js',
];

console.log('\n🔧 BATCH 11b — dedupe methodBlock\n');
for (const t of targets) patch(t);

// Quick sanity: no file should have methodBlock more than once
let ok = true;
for (const t of targets) {
  const c = fs.readFileSync(t, 'utf8');
  const matches = c.match(/const methodBlock = methodGuard/g) || [];
  const n = matches.length;
  console.log(n === 1 ? '✅' : '❌', t, '→', n, 'methodBlock decl(s)');
  if (n !== 1) ok = false;
}

if (!ok) {
  console.error('\nStill duplicated — dumping first 40 lines of each for diagnosis...\n');
  for (const t of targets) {
    console.log('-----', t, '-----');
    console.log(fs.readFileSync(t, 'utf8').split('\n').slice(0, 40).join('\n'));
  }
  process.exit(1);
}

console.log('\n✅ All clean. Building...\n');

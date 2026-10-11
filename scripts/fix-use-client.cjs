const fs = require('fs');
const path = require('path');

function read(p) { return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''; }
function write(p, c) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c, 'utf8'); }

console.log('\n🛠️ Fixing "use client" directive order in practice pages...\n');

const examPages = [
  'src/app/practice/reading/page.js',
  'src/app/practice/listening/page.js',
  'src/app/practice/writing/page.js',
  'src/app/practice/speaking/page.js',
  'src/app/mock-test/page.js',
];

for (const pagePath of examPages) {
  let code = read(pagePath);
  if (!code) continue;

  // 1. Strip any existing import of useTestGuard
  code = code.replace(/import\s*\{\s*useTestGuard\s*\}\s*from\s*['"]@\/hooks\/useTestGuard['"];?\s*/g, '');

  // 2. Ensure "use client"; is at the top, followed immediately by the import
  if (code.includes('"use client";') || code.includes("'use client';")) {
    code = code.replace(/['"]use client['"];?\s*/, '"use client";\nimport { useTestGuard } from "@/hooks/useTestGuard";\n');
  } else {
    code = '"use client";\nimport { useTestGuard } from "@/hooks/useTestGuard";\n' + code;
  }

  // 3. Ensure useTestGuard(true); is present inside the function body
  if (!code.includes('useTestGuard(')) {
    code = code.replace(
      /(export default function \w+\s*\([^)]*\)\s*\{)/,
      `$1\n  useTestGuard(true);`
    );
  }

  write(pagePath, code);
  console.log('✅ Fixed:', pagePath);
}

console.log('\n🧹 Clearing .next build cache...\n');
fs.rmSync('.next', { recursive: true, force: true });
console.log('✅ Deleted .next cache directory.');


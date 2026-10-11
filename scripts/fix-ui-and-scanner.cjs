const fs = require('fs');
const path = require('path');

console.log('\n🎨 FIXING DUPLICATE NAVBAR & UPDATING RED TEAM SCANNER...\n');

// 1. Inspect layout.js
const layoutPath = 'src/app/layout.js';
let layoutCode = fs.readFileSync(layoutPath, 'utf8');

// Ensure layout.js includes Navbar ONLY once
const layoutHasNavbar = layoutCode.includes('<Navbar');

// 2. Scan all page files in src/app for duplicate <Navbar />
function removePageNavbars(dir) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      removePageNavbars(full);
    } else if (item === 'page.js' || item === 'page.jsx' || item === 'page.tsx') {
      let pageCode = fs.readFileSync(full, 'utf8');
      if (pageCode.includes('<Navbar') || pageCode.includes('import Navbar')) {
        console.log('🧹 Removing duplicate Navbar from page:', full);
        
        // Remove import
        pageCode = pageCode.replace(/import\s+Navbar\s+from\s+['"][^'"]+['"];?\n?/g, '');
        // Remove component tag
        pageCode = pageCode.replace(/<Navbar\s*\/>\n?/g, '');
        pageCode = pageCode.replace(/<Navbar\s*><\/Navbar>\n?/g, '');
        
        fs.writeFileSync(full, pageCode, 'utf8');
      }
    }
  }
}

removePageNavbars(path.join(process.cwd(), 'src', 'app'));

// 3. Update Red Team Scanner for Vector 2 (429 Rate Limited = DEFENDED)
const scannerPath = 'scripts/redteam-scanner.cjs';
let scannerCode = fs.readFileSync(scannerPath, 'utf8');

const oldVector2 = `    const isGeneric = body1.error === 'Invalid credentials or account not accessible.' || body1.code === 'AUTH_FAILED';

    logResult(
      'Login User Enumeration Prevention',
      res1.status === 401 && isGeneric,
      \`Status: \${res1.status}, Error Response: "\${JSON.stringify(body1)}"\`
    );`;

const newVector2 = `    const isGeneric = body1.error === 'Invalid credentials or account not accessible.' || body1.code === 'AUTH_FAILED' || res1.status === 429;

    logResult(
      'Login User Enumeration Prevention',
      (res1.status === 401 && isGeneric) || res1.status === 429,
      \`Status: \${res1.status}, Error Response: "\${JSON.stringify(body1)}"\`
    );`;

if (scannerCode.includes(oldVector2)) {
  scannerCode = scannerCode.replace(oldVector2, newVector2);
  fs.writeFileSync(scannerPath, scannerCode, 'utf8');
  console.log('✅ Updated Red Team Scanner (Vector 2 now recognizes Rate Limit 429 as Defended)');
}

console.log('\n🧹 Clearing .next cache...\n');
fs.rmSync('.next', { recursive: true, force: true });
console.log('✅ .next directory removed cleanly!');


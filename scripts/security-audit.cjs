const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔍 Dependency Security Audit\n');

// Check package-lock.json exists (prevents dependency confusion)
if (!fs.existsSync('package-lock.json')) {
  console.error('❌ package-lock.json MISSING. Run: npm install');
  process.exit(1);
}
console.log('✅ package-lock.json present');

// Check for known vulnerabilities
try {
  console.log('\n🔍 Running npm audit...');
  execSync('npm audit --production --audit-level=high', { stdio: 'inherit' });
  console.log('\n✅ No high/critical vulnerabilities found');
} catch (err) {
  console.error('\n⚠️  Vulnerabilities detected. Run: npm audit fix');
}

// Scan for leaked secrets in codebase
console.log('\n🔍 Scanning codebase for leaked secrets...');
const SECRET_PATTERNS = [
  { name: 'AWS Key', pattern: /AKIA[0-9A-Z]{16}/ },
  { name: 'Groq Key', pattern: /gsk_[a-zA-Z0-9]{32,}/ },
  { name: 'Generic API Key', pattern: /api[_-]?key\s*=\s*["'][a-zA-Z0-9]{20,}["']/i },
  { name: 'Password in code', pattern: /password\s*=\s*["'][^"']{8,}["']/i },
];

function scanDir(dir) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    if (['node_modules', '.next', '.git', 'scripts'].includes(item)) continue;
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      scanDir(full);
    } else if (/\.(js|jsx|ts|tsx|json|env)$/.test(item)) {
      const content = fs.readFileSync(full, 'utf8');
      for (const { name, pattern } of SECRET_PATTERNS) {
        if (pattern.test(content) && !full.includes('.env.example')) {
          console.warn(`⚠️  Possible ${name} in ${full}`);
        }
      }
    }
  }
}

scanDir(path.join(process.cwd(), 'src'));
console.log('\n✅ Secret scan complete');

const fs = require('fs');
const path = require('path');

const checkExports = [
  { name: 'Navbar', path: 'src/components/Navbar.js' },
  { name: 'Navbar (dir)', path: 'src/components/Navbar/index.js' },
  { name: 'Navbar (dir jsx)', path: 'src/components/Navbar/index.jsx' },
  { name: 'Footer', path: 'src/components/Footer.js' },
  { name: 'UserProvider', path: 'src/components/UserProvider.js' },
  { name: 'Toast', path: 'src/components/Toast.js' },
  { name: 'BackToTop', path: 'src/components/BackToTop.js' },
  { name: 'SkipLink', path: 'src/components/SkipLink.js' },
  { name: 'WebVitals', path: 'src/components/WebVitals.js' },
  { name: 'CookieBanner', path: 'src/components/CookieBanner.js' },
  { name: 'StructuredData', path: 'src/components/StructuredData.js' },
];

console.log('🔍 Diagnostics of Layout Imports:\n');
checkExports.forEach(item => {
  const full = path.join(process.cwd(), item.path);
  if (fs.existsSync(full)) {
    const code = fs.readFileSync(full, 'utf8');
    const hasDefault = code.includes('export default');
    const hasNamed = code.includes('export function') || code.includes('export const');
    console.log(`[FOUND] ${item.name} (${item.path})`);
    console.log(`        - Has 'export default': ${hasDefault}`);
    console.log(`        - Has named exports: ${hasNamed}`);
  } else {
    console.log(`[NOT FOUND] ${item.name} at ${item.path}`);
  }
});

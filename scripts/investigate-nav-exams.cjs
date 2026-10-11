const fs = require('fs');
const path = require('path');

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(js|jsx|ts|tsx)$/.test(ent.name)) out.push(p);
  }
  return out;
}

console.log("=== 1. Searching for all <Navbar /> usages ===");
const allFiles = walk("src");
const navbarUsages = [];

for (const f of allFiles) {
  const rel = f.replace(/\\/g, '/');
  if (rel === 'src/app/layout.js') continue; // Root layout is supposed to have it
  const txt = fs.readFileSync(f, 'utf8');
  if (/<Navbar[\s/>]/.test(txt)) {
    navbarUsages.push(rel);
  }
}

console.log("Files rendering <Navbar /> (excluding src/app/layout.js):");
if (navbarUsages.length === 0) {
  console.log("  None found in app/components! Let's check sub-components...");
} else {
  navbarUsages.forEach(u => console.log("  - " + u));
}

console.log("\n=== 2. Inspecting src/data/sampleExams.js and src/data/exams/index.js ===");
if (fs.existsSync("src/data/sampleExams.js")) {
  const content = fs.readFileSync("src/data/sampleExams.js", "utf8");
  console.log("sampleExams.js length:", content.length, "bytes");
  console.log("sampleExams.js sample exports/imports:");
  content.split('\n').slice(0, 30).forEach(l => console.log("  " + l));
}

if (fs.existsSync("src/data/exams/index.js")) {
  const content = fs.readFileSync("src/data/exams/index.js", "utf8");
  console.log("\nsrc/data/exams/index.js length:", content.length, "bytes");
  console.log("src/data/exams/index.js sample exports/imports:");
  content.split('\n').slice(0, 30).forEach(l => console.log("  " + l));
}

console.log("\n=== 3. Counting total test files in src/data/exams/ ===");
const categories = ['listening', 'reading', 'speaking', 'writing'];
for (const cat of categories) {
  const dir = path.join('src', 'data', 'exams', cat);
  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
    console.log(`  ${cat}: ${files.length} test files found (${files.join(', ')})`);
  } else {
    console.log(`  ${cat}: directory missing`);
  }
}

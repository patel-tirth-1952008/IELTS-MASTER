const fs = require("fs");
const path = require("path");

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(js|jsx|ts|tsx)$/.test(ent.name)) out.push(p);
  }
  return out;
}

console.log("=== 1. Navbar / layout usage ===");
const roots = ["src/app", "src/components"];
for (const root of roots) {
  for (const file of walk(root)) {
    const txt = fs.readFileSync(file, "utf8");
    if (/Navbar|layout\.js/.test(path.basename(file)) || /<Navbar|from ['\"]@\/components\/Navbar|from ['\"].*Navbar/.test(txt)) {
      const lines = txt.split(/\r?\n/);
      const hits = [];
      lines.forEach((l, i) => {
        if (/Navbar|import.*Navbar/.test(l)) hits.push(String(i + 1).padStart(4) + ": " + l.trim());
      });
      if (hits.length || path.basename(file) === "layout.js") {
        console.log("\nFILE:", file.replace(/\\/g, "/"));
        if (path.basename(file) === "layout.js") {
          lines.slice(0, 80).forEach((l, i) => console.log(String(i + 1).padStart(4) + ": " + l));
        } else {
          hits.forEach((h) => console.log(h));
        }
      }
    }
  }
}

console.log("\n=== 2. Practice pages first 40 lines ===");
for (const p of [
  "src/app/practice/writing/page.js",
  "src/app/practice/reading/page.js",
  "src/app/practice/speaking/page.js",
  "src/app/practice/listening/page.js",
  "src/app/mock-test/page.js",
  "src/app/writing/page.js",
  "src/app/reading/page.js",
  "src/app/speaking/page.js",
  "src/app/listening/page.js",
]) {
  if (!fs.existsSync(p)) {
    console.log("\nMISSING:", p);
    continue;
  }
  const lines = fs.readFileSync(p, "utf8").split(/\r?\n/);
  console.log("\nFILE:", p, "(" + lines.length + " lines)");
  lines.slice(0, 40).forEach((l, i) => console.log(String(i + 1).padStart(4) + ": " + l));
}

console.log("\n=== 3. Exam / test data files ===");
const dataDirs = [
  "src/data",
  "src/lib/exams",
  "src/lib/data",
  "src/app/api/exams",
  "data",
];
for (const d of dataDirs) {
  if (fs.existsSync(d)) {
    console.log("\nDIR:", d);
    for (const f of walk(d)) console.log(" -", f.replace(/\\/g, "/"));
  }
}

// list any *test*.js under src
console.log("\n=== 4. Files matching *test* under src ===");
for (const f of walk("src")) {
  if (/test/i.test(path.basename(f))) console.log(" -", f.replace(/\\/g, "/"));
}

console.log("\n=== 5. Nested layouts ===");
for (const f of walk("src/app")) {
  if (path.basename(f) === "layout.js") console.log(" -", f.replace(/\\/g, "/"));
}

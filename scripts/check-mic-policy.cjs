const fs = require("fs");
const path = require("path");

function walk(dir, out=[]) {
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    const st = fs.statSync(p);
    if (st.isDirectory()) {
      if (["node_modules", ".next", ".git", "scripts/archive"].includes(f)) continue;
      walk(p, out);
    } else if (/\.(js|jsx|ts|tsx|mjs|cjs|json)$/.test(f)) out.push(p);
  }
  return out;
}

const files = walk(".").filter((p) =>
  /next\.config|middleware|headers|vercel|render/i.test(p) || p.startsWith("src\\") || p.startsWith("src/")
);

console.log("=== Permissions-Policy / microphone references ===");
let hits = 0;
for (const p of files) {
  const t = fs.readFileSync(p, "utf8");
  if (/Permissions-Policy|Feature-Policy|microphone|camera|getUserMedia/i.test(t) && /policy|headers|microphone|getUserMedia/i.test(t)) {
    const lines = t.split(/\r?\n/);
    lines.forEach((line, i) => {
      if (/Permissions-Policy|Feature-Policy|microphone=|getUserMedia/i.test(line)) {
        console.log(p + ":" + (i + 1) + ": " + line.trim());
        hits++;
      }
    });
  }
}
if (!hits) console.log("No Permissions-Policy microphone blocks found in source.");

console.log("\n=== next.config files ===");
for (const f of ["next.config.js", "next.config.mjs", "next.config.ts"]) {
  if (fs.existsSync(f)) {
    console.log("\n--- " + f + " ---");
    console.log(fs.readFileSync(f, "utf8"));
  }
}

console.log("\n=== middleware (first 80 lines if exists) ===");
for (const f of ["src/middleware.js", "middleware.js", "src/middleware.ts"]) {
  if (fs.existsSync(f)) {
    console.log("\n--- " + f + " ---");
    console.log(fs.readFileSync(f, "utf8").split(/\r?\n/).slice(0, 80).join("\n"));
  }
}

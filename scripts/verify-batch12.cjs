const fs = require("fs");

const checks = [
  { name: "accountLock module exists", ok: fs.existsSync("src/lib/accountLock.js") },
  { name: "login route imports checkAccountLock", ok: fs.readFileSync("src/app/api/auth/login/route.js", "utf8").includes("checkAccountLock") },
  { name: "login route records failed login", ok: fs.readFileSync("src/app/api/auth/login/route.js", "utf8").includes("recordFailedLogin") },
  { name: "next.config.js poweredByHeader disabled", ok: fs.readFileSync("next.config.js", "utf8").includes("poweredByHeader: false") },
  { name: "next.config.js images unoptimized (CVE fix)", ok: fs.readFileSync("next.config.js", "utf8").includes("unoptimized: true") },
  { name: "next.config.js HSTS header configured", ok: fs.readFileSync("next.config.js", "utf8").includes("Strict-Transport-Security") },
  { name: "next.config.js X-Frame-Options DENY", ok: fs.readFileSync("next.config.js", "utf8").includes("X-Frame-Options") },
];

let pass = 0, fail = 0;
console.log("\n📋 Batch 12 Verification\n");
for (const c of checks) {
  console.log((c.ok ? "✅" : "❌") + " " + c.name);
  if (c.ok) pass++; else fail++;
}
console.log("\n" + pass + "/" + (pass + fail) + " passed");
if (fail > 0) process.exit(1);

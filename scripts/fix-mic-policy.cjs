const fs = require("fs");

const path = "next.config.js";
let code = fs.readFileSync(path, "utf8");

const before = code;

// Replace locked-down microphone policy with self-allowed mic
code = code.replace(
  /microphone=\(\)/g,
  "microphone=(self)"
);

// Safety: if the whole Permissions-Policy line exists, normalize it
code = code.replace(
  /\{ key: "Permissions-Policy", value: "[^"]*" \}/g,
  '{ key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(), interest-cohort=()" }'
);

if (code === before) {
  console.log("?? Could not find Permissions-Policy line to patch. Printing file:");
  console.log(before);
  process.exit(1);
}

fs.writeFileSync(path, code, "utf8");
console.log("? Fixed next.config.js Permissions-Policy");
console.log('   microphone=()  ?  microphone=(self)');

// Show the headers section
const m = code.match(/async headers\([\s\S]*?\n  \},/);
if (m) {
  console.log("\n--- headers() section now ---");
  console.log(m[0]);
}

const fs = require("fs");
const path = require("path");

// Load Cloudflare's schema and validation logic
const schema = require("./.agents/skills/security-audit/report-schema.json");
const { validateDocument } = require("./.agents/skills/security-audit/validate-findings.cjs");

const findingsPath = process.argv[2] || "findings.json";

if (!fs.existsSync(findingsPath)) {
  console.error(`? File not found: ${findingsPath}`);
  process.exit(1);
}

try {
  const content = fs.readFileSync(findingsPath, "utf8");
  const data = JSON.parse(content);
  const errors = validateDocument(data, schema);

  if (errors.length === 0) {
    console.log(`\n========================================================`);
    console.log(`? PASS: ${data.length} finding(s) valid against Cloudflare Schema!`);
    console.log(`========================================================\n`);
  } else {
    console.error(`? Validation failed with ${errors.length} error(s):`);
    errors.forEach(err => console.error(`  - ${err}`));
    process.exit(1);
  }
} catch (err) {
  console.error(`? Error parsing JSON: ${err.message}`);
  process.exit(1);
}

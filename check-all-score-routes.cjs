const fs = require("fs");
const paths = [
  "src/app/api/score/reading/route.js",
  "src/app/api/score/listening/route.js",
  "src/app/api/score/writing/route.js",
  "src/app/api/score/speaking/route.js"
];

paths.forEach(p => {
  console.log("=== " + p + " ===");
  if (fs.existsSync(p)) {
    console.log(fs.readFileSync(p, "utf8"));
  }
});

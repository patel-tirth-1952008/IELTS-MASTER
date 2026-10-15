const fs = require("fs");
if (fs.existsSync("src/app/api/auth/reset-password/route.js")) {
  console.log(fs.readFileSync("src/app/api/auth/reset-password/route.js", "utf8"));
}

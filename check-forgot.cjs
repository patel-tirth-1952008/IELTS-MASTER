const fs = require("fs");
if (fs.existsSync("src/app/api/auth/forgot-password/route.js")) {
  console.log(fs.readFileSync("src/app/api/auth/forgot-password/route.js", "utf8"));
}

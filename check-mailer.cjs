const fs = require("fs");
if (fs.existsSync("src/lib/mailer.js")) {
  console.log(fs.readFileSync("src/lib/mailer.js", "utf8"));
}

const fs = require("fs");
if (fs.existsSync("src/app/api/score/reading/route.js")) {
  console.log(fs.readFileSync("src/app/api/score/reading/route.js", "utf8"));
}

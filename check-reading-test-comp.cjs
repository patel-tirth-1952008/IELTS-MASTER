const fs = require("fs");
if (fs.existsSync("src/components/ReadingTest.js")) {
  console.log(fs.readFileSync("src/components/ReadingTest.js", "utf8"));
}

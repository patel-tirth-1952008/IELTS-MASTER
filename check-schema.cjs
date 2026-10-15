const fs = require("fs");
if (fs.existsSync("prisma/schema.prisma")) {
  console.log(fs.readFileSync("prisma/schema.prisma", "utf8"));
}

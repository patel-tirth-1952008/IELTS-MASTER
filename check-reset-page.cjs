const fs = require("fs");
const paths = ["src/app/(auth)/reset-password/page.jsx", "src/app/(auth)/reset-password/page.js", "src/app/reset-password/page.jsx", "src/app/reset-password/page.js"];
paths.forEach(p => {
  if (fs.existsSync(p)) {
    console.log("Found:", p);
    console.log(fs.readFileSync(p, "utf8"));
  }
});

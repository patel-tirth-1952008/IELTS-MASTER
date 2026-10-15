const fs = require("fs");
const path = "src/app/login/page.js";

if (fs.existsSync(path)) {
  let content = fs.readFileSync(path, "utf8");
  if (!content.includes("/forgot-password")) {
    content = content.replace(
      /href="\/reset-password"/g,
      'href="/forgot-password"'
    );
    if (!content.includes("/forgot-password")) {
      content = content.replace(
        '</form>',
        '<div className="text-center pt-2"><a href="/forgot-password" className="text-xs text-indigo-400 hover:underline">Forgot your password?</a></div></form>'
      );
    }
    fs.writeFileSync(path, content);
    console.log("? Added /forgot-password link to login page.");
  } else {
    console.log("?? /forgot-password link already exists on login page.");
  }
}

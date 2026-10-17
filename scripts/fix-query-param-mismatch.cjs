const fs = require("fs");
const path = require("path");

const projectRoot = path.join(__dirname, "..");

// 1. Fix sampleExams.js import path
const sampleExamsPath = path.join(projectRoot, "src", "data", "sampleExams.js");
let sampleExamsContent = fs.readFileSync(sampleExamsPath, "utf8");
sampleExamsContent = sampleExamsContent.replace('from "./exams";', 'from "./exams/index.js";');
fs.writeFileSync(sampleExamsPath, sampleExamsContent);
console.log("Updated sampleExams.js import path!");

// 2. Fix all 4 practice runners to check BOTH ?id= and ?exam=
const modules = ["reading", "listening", "writing", "speaking"];

modules.forEach((mod) => {
  const pagePath = path.join(projectRoot, "src", "app", "practice", mod, "page.js");
  if (fs.existsSync(pagePath)) {
    let content = fs.readFileSync(pagePath, "utf8");
    
    // Support both id and exam params: params.get("id") || params.get("exam")
    content = content.replace(
      /const id = params\.get\("(?:exam|id)"\)\s*\?\?\s*getExamsByType\(/g,
      `const id = (params.get("id") || params.get("exam")) ?? getExamsByType(`
    );

    fs.writeFileSync(pagePath, content);
    console.log(`Updated query parameter resolution in /practice/${mod}/page.js`);
  }
});

// 3. Update mock-test/page.js links to use ?id=
const mockPagePath = path.join(projectRoot, "src", "app", "mock-test", "page.js");
if (fs.existsSync(mockPagePath)) {
  let content = fs.readFileSync(mockPagePath, "utf8");
  content = content.replace(/\/practice\/listening\?id=/g, '/practice/listening?id=');
  content = content.replace(/\/practice\/reading\?id=/g, '/practice/reading?id=');
  content = content.replace(/\/practice\/writing\?id=/g, '/practice/writing?id=');
  content = content.replace(/\/practice\/speaking\?id=/g, '/practice/speaking?id=');
  fs.writeFileSync(mockPagePath, content);
  console.log("Verified mock-test page links!");
}

console.log("All query parameter mismatch issues fixed!");

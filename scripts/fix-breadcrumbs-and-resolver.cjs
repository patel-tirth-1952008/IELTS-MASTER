const fs = require("fs");
const path = require("path");

const projectRoot = path.join(__dirname, "..");

// 1. Fix sampleExams.js (Add strict guard for mock tests)
const sampleExamsJs = `import allExams, { listeningExams, readingExams, writingExams, speakingExams, mockExams } from "./exams";

export const EXAM_TYPES = ["reading", "writing", "listening", "speaking"];

export const BAND_LABELS = {
  reading: "Reading",
  writing: "Writing",
  listening: "Listening",
  speaking: "Speaking",
};

export const sampleExams = [...allExams];

export function getExamById(id) {
  if (!id) return null;
  
  // 1. Exact match
  let exam = sampleExams.find((e) => e.id === id);
  if (exam) return exam;

  // GUARD: If it is a mock test, STOP here. Do not fall back to regular reading/listening tests.
  if (id.includes("mock")) {
    return null;
  }

  // 2. Fuzzy match for standard practice tests only
  const matchNum = id.match(/\\d+/);
  const num = matchNum ? matchNum[0] : null;

  if (id.includes("reading")) {
    exam = sampleExams.find((e) => e.id === \`reading-test-\${num}\` || e.id === \`reading-\${num}\` || e.id === \`reading-full-\${num}\`);
  } else if (id.includes("listening")) {
    exam = sampleExams.find((e) => e.id === \`listening-test-\${num}\` || e.id === \`listening-\${num}\`);
  } else if (id.includes("writing")) {
    exam = sampleExams.find((e) => e.id === \`writing-test-\${num}\` || e.id === \`writing-\${num}\`);
  } else if (id.includes("speaking")) {
    exam = sampleExams.find((e) => e.id === \`speaking-test-\${num}\` || e.id === \`speaking-\${num}\`);
  }

  if (exam) return exam;

  if (num) {
    exam = sampleExams.find((e) => e.id.endsWith(\`-\${num}\`));
  }

  return exam ?? null;
}

export function getExamsByType(type) {
  if (type === "listening") return listeningExams;
  if (type === "reading") return readingExams;
  if (type === "writing") return writingExams;
  if (type === "speaking") return speakingExams;
  return sampleExams.filter((e) => e.type === type && !e.id.startsWith("mock-"));
}
`;

fs.writeFileSync(path.join(projectRoot, "src", "data", "sampleExams.js"), sampleExamsJs);
console.log("Fixed sampleExams.js resolver!");

// 2. Fix Breadcrumbs in Practice Pages dynamically
const types = ["listening", "reading", "writing", "speaking"];
types.forEach(type => {
  const filePath = path.join(projectRoot, "src", "app", "practice", type, "page.js");
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, "utf8");
    const typeCap = type.charAt(0).toUpperCase() + type.slice(1);
    
    // Only replace if it hasn't been updated yet
    if (!content.includes("exam?.id?.includes('mock')")) {
      // Find the existing Breadcrumbs tag and replace it with a dynamic one
      content = content.replace(
        /<Breadcrumbs\s+trail=\{[^>]*\}\s*\/>/g,
        `<Breadcrumbs trail={exam?.id?.includes('mock') ? [{ label: "Mock Tests", href: "/mock-test" }, { label: exam?.title || "Mock Test" }] : [{ label: "${typeCap}", href: "/${type}" }, { label: exam?.title || "Practice Test" }]} />`
      );
      fs.writeFileSync(filePath, content);
      console.log(`Updated breadcrumbs in /practice/${type}/page.js`);
    }
  }
});

console.log("All UI and Data routing bugs fixed!");

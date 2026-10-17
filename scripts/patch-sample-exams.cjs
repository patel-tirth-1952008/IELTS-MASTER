const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '../src/data/sampleExams.js');

const updated = `import allExams from "./exams";

export const EXAM_TYPES = ["reading", "writing", "listening", "speaking"];

export const BAND_LABELS = {
  reading: "Reading",
  writing: "Writing",
  listening: "Listening",
  speaking: "Speaking",
};

// Full catalogue comes from src/data/exams
export const sampleExams = [...allExams];

/**
 * Smart Exam Resolver:
 * Finds exam by exact ID or fuzzy patterns (e.g. '1', 'reading-1', 'reading-academic-1' -> 'reading-test-1')
 */
export function getExamById(id) {
  if (!id) return null;
  
  // 1. Exact match
  let exam = sampleExams.find((e) => e.id === id);
  if (exam) return exam;

  // 2. Standardized ID normalization (extract numeric suffix)
  const matchNum = id.match(/\\d+/);
  const num = matchNum ? matchNum[0] : null;

  if (id.includes('reading')) {
    exam = sampleExams.find((e) => e.id === \`reading-test-\${num}\` || e.id === \`reading-\${num}\`);
  } else if (id.includes('listening')) {
    exam = sampleExams.find((e) => e.id === \`listening-test-\${num}\` || e.id === \`listening-\${num}\`);
  } else if (id.includes('writing')) {
    exam = sampleExams.find((e) => e.id === \`writing-test-\${num}\` || e.id === \`writing-\${num}\`);
  } else if (id.includes('speaking')) {
    exam = sampleExams.find((e) => e.id === \`speaking-test-\${num}\` || e.id === \`speaking-\${num}\`);
  }

  if (exam) return exam;

  // 3. Fallback: match by number only
  if (num) {
    exam = sampleExams.find((e) => e.id.endsWith(\`-\${num}\`));
  }

  return exam ?? null;
}

export function getExamsByType(type) {
  return sampleExams.filter((e) => e.type === type);
}
`;

fs.writeFileSync(file, updated, 'utf8');
console.log('? Successfully patched src/data/sampleExams.js with Smart Exam Resolver');

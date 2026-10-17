import allExams, { listeningExams, readingExams, writingExams, speakingExams, mockExams } from "./exams/index.js";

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
  const matchNum = id.match(/\d+/);
  const num = matchNum ? matchNum[0] : null;

  if (id.includes("reading")) {
    exam = sampleExams.find((e) => e.id === `reading-test-${num}` || e.id === `reading-${num}` || e.id === `reading-full-${num}`);
  } else if (id.includes("listening")) {
    exam = sampleExams.find((e) => e.id === `listening-test-${num}` || e.id === `listening-${num}`);
  } else if (id.includes("writing")) {
    exam = sampleExams.find((e) => e.id === `writing-test-${num}` || e.id === `writing-${num}`);
  } else if (id.includes("speaking")) {
    exam = sampleExams.find((e) => e.id === `speaking-test-${num}` || e.id === `speaking-${num}`);
  }

  if (exam) return exam;

  if (num) {
    exam = sampleExams.find((e) => e.id.endsWith(`-${num}`));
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

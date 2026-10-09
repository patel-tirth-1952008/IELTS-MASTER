import { allExams } from "./exams/index";

export const EXAM_TYPES = ["reading", "writing", "listening", "speaking"];

export const BAND_LABELS = {
  reading: "Reading",
  writing: "Writing",
  listening: "Listening",
  speaking: "Speaking",
};

// Full catalogue comes from src/data/exams (multi-part writing/speaking included).
export const sampleExams = [...allExams];

export function getExamById(id) {
  return sampleExams.find((e) => e.id === id) ?? null;
}

export function getExamsByType(type) {
  return sampleExams.filter((e) => e.type === type);
}

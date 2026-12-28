import {
  listeningExams, readingExams, writingExams, speakingExams, mockExams,
} from "@/data/exams";
import { MOCK_TESTS } from "@/data/mockTests";
import { TASK1_DATA } from "@/data/task1";

// Server-side catalogue. Pages and API routes read exams from here; browsers
// only ever receive the one exam they open, without its answer key.

export const SKILLS = ["reading", "listening", "writing", "speaking"];
const number = (id) => Number(id.match(/\d+/)?.[0] ?? 0);
const slugOf = (exam) => `test-${number(exam.id)}`;
const byNumber = (a, b) => number(a.id) - number(b.id);

const PRACTICE = {
  reading: [...readingExams].sort(byNumber),
  listening: [...listeningExams].sort(byNumber),
  writing: [...writingExams].sort(byNumber),
  speaking: [...speakingExams].sort(byNumber),
};
const ALL = new Map(
  [...Object.values(PRACTICE).flat(), ...mockExams].map((exam) => [exam.id, exam])
);

export const getExam = (id) => (typeof id === "string" ? ALL.get(id) ?? null : null);
export const getPracticeExam = (skill, slug) => PRACTICE[skill]?.find((e) => slugOf(e) === slug) ?? null;
export const practiceSlugs = (skill) => PRACTICE[skill].map(slugOf);

/** Where an exam lives on the site. */
export function examPath(id) {
  const exam = getExam(id);
  if (!exam) return "/practice";
  if (exam.id.startsWith("mock-")) return `/mock-test/mock-test-${number(exam.id)}/${exam.type}`;
  return `/${exam.type}/${slugOf(exam)}`;
}

/** Topics of a test, taken from its own content, for cards and page titles. */
export function examTopics(exam) {
  if (exam.passages) return exam.passages.map((p) => p.title.replace(/^.*?passage\s*\d+\s*[:.–—-]\s*/i, ""));
  if (exam.sections) return exam.sections.map((s) => s.title.replace(/^.*?section\s*\d+\s*[:.–—-]\s*/i, ""));
  if (exam.tasks) {
    const t2 = exam.tasks.find((t) => t.type === "task2");
    return t2 ? [t2.prompt.split("\n")[0]] : [];
  }
  const cue = exam.parts?.find((p) => Number(p.part) === 2);
  return cue ? [cue.prompt.split("\n")[0]] : [];
}

export const listExams = (skill) =>
  PRACTICE[skill].map((exam) => ({
    id: exam.id,
    href: examPath(exam.id),
    title: `${skill[0].toUpperCase()}${skill.slice(1)} Test ${number(exam.id)}`,
    topics: examTopics(exam),
    durationMin: exam.durationMin ?? exam.duration ?? 60,
    difficulty: exam.difficulty,
  }));

export const examQuestions = (exam) =>
  (exam.passages ?? exam.sections ?? []).flatMap((part) => part.questions ?? []);

/** Drop answers and explanations before an exam is sent to the browser. */
export function publicExam(exam) {
  const strip = (part) => ({
    ...part,
    questions: (part.questions ?? []).map(({ answer, explanation, ...q }) => q),
  });
  return {
    ...exam,
    durationMin: exam.durationMin ?? exam.duration ?? 60,
    ...(exam.passages ? { passages: exam.passages.map(strip) } : {}),
    ...(exam.sections ? { sections: exam.sections.map(strip) } : {}),
    ...(exam.tasks
      ? { tasks: exam.tasks.map((t) => ({ ...t, visual: t.type === "task1" ? TASK1_DATA[exam.id] ?? null : null })) }
      : {}),
  };
}

export const mocks = MOCK_TESTS.map((m) => ({
  ...m,
  sections: ["listening", "reading", "writing", "speaking"].map((skill) => ({
    skill,
    id: m[`${skill}Id`],
    href: `/mock-test/${m.id}/${skill}`,
    topics: examTopics(getExam(m[`${skill}Id`])),
  })),
}));
export const getMock = (id) => mocks.find((m) => m.id === id) ?? null;

export const COUNTS = {
  reading: PRACTICE.reading.length,
  listening: PRACTICE.listening.length,
  writing: PRACTICE.writing.length,
  speaking: PRACTICE.speaking.length,
  mocks: MOCK_TESTS.length,
  get practice() {
    return this.reading + this.listening + this.writing + this.speaking;
  },
};

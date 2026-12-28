import { prisma } from "@/lib/prisma";
import { getExam } from "@/lib/exams";

/**
 * How far one mock section is, and its band once every part has been marked.
 * Reading and listening are one attempt. Writing needs both tasks (Task 2
 * counts double, as in the real test). Speaking needs all three parts.
 */
export async function mockSection(userId, latest) {
  const exam = getExam(latest.examId);
  if (!exam?.tasks && !exam?.parts) return { band: latest.bandScore, done: 1, of: 1 };

  const rows = await prisma.submission.findMany({
    where: { userId, examId: latest.examId },
    orderBy: { createdAt: "desc" },
    take: 60,
    select: { bandScore: true, answers: true },
  });
  const pieces = exam.tasks ?? exam.parts;
  const field = exam.tasks ? "taskId" : "partId";
  const found = pieces.map((p) => {
    // Newest answer to each question of this part, then their mean.
    const byQuestion = new Map();
    for (const r of rows) {
      if (r.answers?.[field] !== p.id || r.bandScore === null) continue;
      const q = r.answers.question ?? "";
      if (!byQuestion.has(q)) byQuestion.set(q, r.bandScore);
    }
    const bands = [...byQuestion.values()];
    return { weight: p.type === "task2" ? 2 : 1, band: bands.length ? bands.reduce((a, b) => a + b, 0) / bands.length : null };
  });
  const done = found.filter((f) => f.band !== null).length;
  if (done < pieces.length) return { band: null, done, of: pieces.length };
  const mean = found.reduce((n, f) => n + f.band * f.weight, 0) / found.reduce((n, f) => n + f.weight, 0);
  return { band: Math.floor(mean * 2) / 2, done, of: pieces.length };
}

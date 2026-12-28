import { getExam, examQuestions } from "@/lib/exams";
import { bandFromRaw } from "@/lib/bands";
import { isCorrect } from "@/lib/answers";
import { saveAttempt } from "@/lib/submissions";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

const seconds = (v) => (Number.isFinite(Number(v)) ? Math.min(86400, Math.max(0, Math.round(Number(v)))) : null);

/** Reading and listening share one marker. The answer key stays on the server. */
export const objectiveRoute = (kind) =>
  withApiGuard(
    async (req, { body, user }) => {
      const exam = getExam(body.examId);
      if (!exam || exam.type !== kind) return jsonError("We could not find that test.", 404);

      const given = body.answers && typeof body.answers === "object" ? body.answers : {};
      const detail = examQuestions(exam).map((q, i) => {
        const answer = Object.hasOwn(given, q.id) ? String(given[q.id] ?? "").slice(0, 200) : "";
        return {
          id: q.id,
          number: i + 1,
          questionText: q.text ?? q.question ?? "",
          userAnswer: answer,
          correctAnswer: Array.isArray(q.answer) ? q.answer[0] : String(q.answer),
          isCorrect: isCorrect(answer, q.answer, q.text ?? q.question),
          explanation: q.explanation ?? "",
        };
      });

      const total = detail.length;
      const correct = detail.filter((d) => d.isCorrect).length;
      const bandScore = bandFromRaw(kind, correct, total);
      const saved = await saveAttempt(user, {
        examType: kind.toUpperCase(),
        examId: exam.id,
        score: correct,
        bandScore,
        timeTaken: seconds(body.timeTaken),
        answers: { correct, total, detail },
      });
      return jsonOk({ bandScore, correct, total, detail, ...saved });
    },
    { name: `score-${kind}`, withUser: true }
  );

import { mark, writingPrompt, speakingPrompt } from "@/lib/examiner";
import { getExam } from "@/lib/exams";
import { TASK1_DATA, describeVisual } from "@/data/task1";
import { saveAttempt } from "@/lib/submissions";
import { rateLimit, acquireLock, releaseLock } from "@/lib/rateLimit";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";
import { questionsOf } from "@/lib/speakingQuestions";
import { sanitizeText } from "@/lib/security";

const DAY = 24 * 60 * 60 * 1000;
const PER_USER_PER_DAY = 40;
const PER_SITE_PER_DAY = Number(process.env.AI_DAILY_LIMIT) || 2000;
const wordsIn = (s) => s.split(/\s+/).filter(Boolean).length;

function writing(body) {
  const exam = getExam(body.examId);
  const task = exam?.type === "writing" ? exam.tasks.find((t) => t.id === body.taskId) : null;
  if (!task) return { error: "We could not find that writing task.", status: 404 };
  const answer = sanitizeText(body.text, 6000);
  const words = wordsIn(answer);
  if (words < 40) return { error: "Write at least 40 words so there is enough to mark." };
  const visual = task.type === "task1" ? describeVisual(TASK1_DATA[exam.id]) : "";
  return {
    exam, answer, words,
    prompt: writingPrompt({ task, visual, words }),
    extra: { taskId: task.id, taskType: task.type, minWords: task.minWords },
  };
}

function speaking(body) {
  const exam = getExam(body.examId);
  const part = exam?.type === "speaking" ? exam.parts.find((p) => p.id === body.partId) : null;
  if (!part) return { error: "We could not find that question.", status: 404 };
  const question = questionsOf(part)[Number(part.part) === 2 ? 0 : Number(body.questionIndex)] ?? part.prompt;
  const answer = sanitizeText(body.transcript, 5000);
  const words = wordsIn(answer);
  if (words < 10) return { error: "Say or type at least 10 words so there is enough to mark." };
  return {
    exam, answer, words,
    prompt: speakingPrompt({ part: part.part, question, words }),
    extra: { partId: part.id, question },
  };
}

/** Writing and speaking: signed in, one at a time, with daily caps on AI cost. */
export const aiRoute = (kind) =>
  withApiGuard(
    async (req, { body, user }) => {
      const input = kind === "writing" ? writing(body) : speaking(body);
      if (input.error) return jsonError(input.error, input.status ?? 400);

      const lock = `mark:${user.id}`;
      if (!(await acquireLock(lock, 60_000))) {
        return jsonError("We are still marking your last answer. Please wait a moment.", 409);
      }
      try {
        const mine = await rateLimit({ key: `ai:${user.id}`, limit: PER_USER_PER_DAY, windowMs: DAY });
        if (mine.limited) return jsonError(`You have used today's ${PER_USER_PER_DAY} AI checks. Please come back tomorrow.`, 429);
        const site = await rateLimit({ key: "ai:site", limit: PER_SITE_PER_DAY, windowMs: DAY });
        if (site.limited) return jsonError("AI marking is very busy today. Your answer is still in the box, so please try again later.", 503);

        const result = await mark(kind, input.prompt, input.answer);
        if (!result) {
          return jsonError("AI marking is not available right now, so we have not given you a band. Your answer is still in the box. Please try again in a few minutes.", 503, { code: "AI_UNAVAILABLE" });
        }
        const saved = await saveAttempt(user, {
          examType: kind.toUpperCase(),
          examId: input.exam.id,
          bandScore: result.band,
          feedback: result.feedback,
          timeTaken: Math.min(86400, Math.max(0, Math.round(Number(body.timeTaken) || 0))),
          answers: { ...input.extra, answer: input.answer, words: input.words, ...result },
        });
        return jsonOk({ ...result, words: input.words, ...input.extra, ...saved });
      } finally {
        await releaseLock(lock);
      }
    },
    { name: `score-${kind}`, auth: true }
  );

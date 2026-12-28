import { prisma } from "@/lib/prisma";
import { overallBand } from "@/lib/bands";

const DAY = 24 * 60 * 60 * 1000;
const MAX_SAVED_PER_DAY = 100;
export const EMPTY_STATS = {
  totalTests: 0, readingAvg: null, writingAvg: null, listeningAvg: null, speakingAvg: null, averageBand: null, studyStreak: 0,
};

/** Days in a row with at least one attempt, counting back from today. */
function streak(dates, now = new Date()) {
  const days = new Set(dates.map((d) => Math.floor(d.getTime() / DAY)));
  let day = Math.floor(now.getTime() / DAY);
  if (!days.has(day)) day -= 1;
  let count = 0;
  while (days.has(day)) {
    count += 1;
    day -= 1;
  }
  return count;
}

export async function loadStats(userId) {
  const [groups, recentDays] = await Promise.all([
    prisma.submission.groupBy({
      by: ["examType"],
      where: { userId, bandScore: { not: null } },
      _avg: { bandScore: true },
      _count: { _all: true },
    }),
    prisma.submission.findMany({
      where: { userId, createdAt: { gt: new Date(Date.now() - 366 * DAY) } },
      select: { createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 2000,
    }),
  ]);
  const avg = (type) => {
    const row = groups.find((g) => g.examType.toUpperCase() === type);
    return row ? Math.round(row._avg.bandScore * 10) / 10 : null;
  };
  const skills = {
    readingAvg: avg("READING"), writingAvg: avg("WRITING"),
    listeningAvg: avg("LISTENING"), speakingAvg: avg("SPEAKING"),
  };
  return {
    ...skills,
    totalTests: groups.reduce((n, g) => n + g._count._all, 0),
    averageBand: overallBand(Object.values(skills)),
    studyStreak: streak(recentDays.map((s) => s.createdAt)),
  };
}

/** Save one attempt. A storage problem must not hide the student's result. */
export async function saveAttempt(user, data) {
  if (!user) return {};
  try {
    // Far more than anyone can practise; keeps one account from filling the database.
    const today = await prisma.submission.count({ where: { userId: user.id, createdAt: { gt: new Date(Date.now() - DAY) } } });
    if (today >= MAX_SAVED_PER_DAY) return { saveFailed: true };
    const { id } = await prisma.submission.create({ data: { userId: user.id, ...data }, select: { id: true } });
    return { submissionId: id, stats: await loadStats(user.id) };
  } catch (err) {
    console.error("[saveAttempt]", err?.message);
    return { saveFailed: true };
  }
}

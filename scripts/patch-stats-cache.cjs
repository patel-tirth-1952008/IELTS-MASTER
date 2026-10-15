const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '../src/app/api/stats/route.js');

const updated = `import { prisma } from "@/lib/prisma";
import { getCurrentUser, getSessionUser, publicUser } from "@/lib/auth";
import { withApiGuard, jsonOk } from "@/lib/apiGuard";
import { getOrSetCache } from "@/lib/cache";

const ZERO_STATS = {
  totalTests: 0,
  readingAvg: 0,
  writingAvg: 0,
  listeningAvg: 0,
  speakingAvg: 0,
  averageBand: 0,
  studyStreak: 0,
};

async function fetchStatsForUser(userId) {
  const [user, allSubmissions, recent] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, include: { stats: true } }),
    prisma.submission.findMany({
      where: { userId },
      select: { examType: true, bandScore: true, score: true },
    }).catch(() => []),
    prisma.submission.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true, examType: true, examId: true,
        bandScore: true, score: true, createdAt: true,
      },
    }).catch(() => []),
  ]);

  if (!user) {
    return { authenticated: false, user: null, stats: ZERO_STATS, recent: [] };
  }

  // Dynamically calculate averages across all submissions
  const totalTests = allSubmissions.length;
  let rSum = 0, rCount = 0;
  let lSum = 0, lCount = 0;
  let wSum = 0, wCount = 0;
  let sSum = 0, sCount = 0;

  allSubmissions.forEach((s) => {
    const band = s.bandScore ?? s.score;
    if (band == null || isNaN(band)) return;
    const type = (s.examType || "").toUpperCase();

    if (type === "READING") { rSum += band; rCount++; }
    else if (type === "LISTENING") { lSum += band; lCount++; }
    else if (type === "WRITING") { wSum += band; wCount++; }
    else if (type === "SPEAKING") { sSum += band; sCount++; }
  });

  const readingAvg = rCount ? Number((rSum / rCount).toFixed(1)) : 0;
  const listeningAvg = lCount ? Number((lSum / lCount).toFixed(1)) : 0;
  const writingAvg = wCount ? Number((wSum / wCount).toFixed(1)) : 0;
  const speakingAvg = sCount ? Number((sSum / sCount).toFixed(1)) : 0;

  let avgSum = 0, avgCount = 0;
  if (rCount) { avgSum += readingAvg; avgCount++; }
  if (lCount) { avgSum += listeningAvg; avgCount++; }
  if (wCount) { avgSum += writingAvg; avgCount++; }
  if (sCount) { avgSum += speakingAvg; avgCount++; }
  const averageBand = avgCount ? Number((avgSum / avgCount).toFixed(1)) : 0;

  const computedStats = {
    totalTests,
    readingAvg,
    listeningAvg,
    writingAvg,
    speakingAvg,
    averageBand,
    studyStreak: user.stats?.studyStreak ?? (totalTests > 0 ? 1 : 0),
  };

  // Keep DB UserStats table updated in background
  if (user.id) {
    prisma.userStats.upsert({
      where: { userId: user.id },
      update: computedStats,
      create: { userId: user.id, ...computedStats },
    }).catch((err) => console.error("UserStats upsert error:", err));
  }

  return {
    authenticated: true,
    user: publicUser(user),
    stats: computedStats,
    recent,
  };
}

async function handler() {
  try {
    const session = getCurrentUser();
    if (!session?.userId) {
      return jsonOk({ authenticated: false, user: null, stats: ZERO_STATS, recent: [] });
    }

    const userId = session.userId;

    // Use Cache Guard with Single-Flight & SWR to protect database from thundering herd
    const data = await getOrSetCache({
      key: \`user:stats:\${userId}\`,
      fetchFn: () => fetchStatsForUser(userId),
      ttlSeconds: 60,       // Fresh for 1 minute
      staleSeconds: 300     // Stale for 5 minutes (SWR)
    });

    return jsonOk(data);
  } catch (err) {
    console.error("[stats] db error:", err?.code ?? err?.message ?? err);
    return jsonOk({
      authenticated: false,
      user: null,
      stats: ZERO_STATS,
      recent: [],
      degraded: true,
    });
  }
}

export const GET = withApiGuard(handler, { name: "stats", rateLimitBy: "user" });
export const dynamic = "force-dynamic";
`;

fs.writeFileSync(file, updated, 'utf8');
console.log('? Patched src/app/api/stats/route.js with getOrSetCache Guard');

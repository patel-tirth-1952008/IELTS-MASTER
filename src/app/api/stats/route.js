import { prisma } from "@/lib/prisma";
import { publicUser } from "@/lib/auth";
import { loadStats, EMPTY_STATS } from "@/lib/submissions";
import { withApiGuard, jsonOk } from "@/lib/apiGuard";

export const dynamic = "force-dynamic";

// The one call the header makes: who is signed in, their averages, last tests.
async function handler(req, { user }) {
  if (!user) return jsonOk({ authenticated: false, user: null, stats: EMPTY_STATS, recent: [] });
  const [stats, recent] = await Promise.all([
    loadStats(user.id),
    prisma.submission.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 10,
      select: { id: true, examType: true, examId: true, bandScore: true, score: true, createdAt: true },
    }),
  ]);
  return jsonOk({ authenticated: true, user: publicUser(user), stats, recent });
}

export const GET = withApiGuard(handler, { name: "stats", withUser: true });

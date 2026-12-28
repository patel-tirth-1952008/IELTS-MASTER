import { prisma } from "@/lib/prisma";
import { mockSection } from "@/lib/mockSection";
import { loadStats } from "@/lib/submissions";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

export const dynamic = "force-dynamic";

const idsFrom = (req) =>
  (new URL(req.url).searchParams.get("examId") ?? "")
    .split(",").map((s) => s.trim()).filter((s) => /^[a-z0-9-]{1,60}$/.test(s)).slice(0, 8);

// GET ?examId=a,b : the latest attempt of each exam, for the signed-in user.
async function latest(req, { user }) {
  const ids = idsFrom(req);
  if (!ids.length) return jsonError("Missing examId.", 400);
  if (!user) return jsonOk({ submissions: [] });
  const submissions = await prisma.submission.findMany({
    where: { userId: user.id, examId: { in: ids } },
    orderBy: { createdAt: "desc" },
    distinct: ["examId"],
    select: { id: true, examId: true, examType: true, bandScore: true, score: true, createdAt: true },
  });
  const sections = await Promise.all(
    submissions.map(async (s) => ({ ...s, section: s.examId.startsWith("mock-") ? await mockSection(user.id, s) : undefined }))
  );
  return jsonOk({ submissions: sections });
}

async function erase(req, { user }) {
  const ids = idsFrom(req);
  if (ids.length !== 1) return jsonError("Missing examId.", 400);
  await prisma.submission.deleteMany({ where: { userId: user.id, examId: ids[0] } });
  return jsonOk({ stats: await loadStats(user.id) });
}

export const GET = withApiGuard(latest, { name: "submissions", withUser: true });
export const DELETE = withApiGuard(erase, { name: "submissions", auth: true });

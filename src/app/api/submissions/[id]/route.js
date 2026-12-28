import { prisma } from "@/lib/prisma";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

async function handler(req, { user, params }) {
  // Filtering by owner in the query means another person's id is simply "not found".
  const submission = await prisma.submission.findFirst({ where: { id: String(params.id), userId: user.id } });
  if (!submission) return jsonError("We could not find that result.", 404);
  return jsonOk({ submission });
}

export const GET = withApiGuard(handler, { name: "submissions", auth: true });

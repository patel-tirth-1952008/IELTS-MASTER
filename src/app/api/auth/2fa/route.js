import { prisma } from "@/lib/prisma";
import { issueSession, publicUser } from "@/lib/auth";
import { consumeCode, CODE_ERRORS } from "@/lib/codes";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

// Completes a sign-in that /api/auth/login paused for an emailed code.
async function handler(req, { body, ip }) {
  const id = String(body.challengeId ?? "");
  const code = String(body.code ?? "").trim();
  if (!id) return jsonError("Please sign in again.", 400);
  if (!/^\d{6}$/.test(code)) return jsonError("Please enter the 6-digit code.", 400);

  const result = await consumeCode("twoFactor", { id, type: "2fa" }, code);
  if (!result.ok) return jsonError(CODE_ERRORS[result.reason], result.reason === "locked" ? 429 : 400);

  const user = await prisma.user.findUnique({ where: { id: result.record.userId } });
  if (!user || user.deletedAt) return jsonError("Please sign in again.", 400);
  await prisma.$transaction([
    prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date(), lastLoginIp: ip } }),
    prisma.loginAttempt.create({ data: { userId: user.id, email: user.email, ip, success: true, reason: "2fa" } }),
  ]);
  await issueSession(user);
  return jsonOk({ user: publicUser(user) });
}

export const POST = withApiGuard(handler, { name: "2fa" });

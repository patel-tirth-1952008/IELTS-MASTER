import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword, issueSession } from "@/lib/auth";
import { validatePasswordStrength } from "@/lib/security";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

async function handler(req, { body, user }) {
  const row = await prisma.user.findUnique({ where: { id: user.id }, select: { password: true } });
  if (!(await verifyPassword(body.currentPassword, row?.password))) {
    return jsonError("Your current password is incorrect.", 400);
  }
  const next = String(body.newPassword ?? "");
  const strength = validatePasswordStrength(next, { email: user.email, name: user.name ?? "" });
  if (!strength.ok) return jsonError(strength.problems[0] ?? "Please choose a stronger password.", 400);

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: { password: await hashPassword(next), passwordChangedAt: new Date(), tokenVersion: { increment: 1 } },
  });
  await prisma.passwordReset.updateMany({ where: { userId: user.id, consumedAt: null }, data: { consumedAt: new Date() } });
  await issueSession(updated); // this device stays signed in, all others are signed out
  return jsonOk({ message: "Password changed. Your other devices have been signed out." });
}

export const POST = withApiGuard(handler, { name: "change-password", auth: true });

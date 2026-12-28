import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import { normalizeEmail, validatePasswordStrength } from "@/lib/security";
import { consumeCode, CODE_ERRORS } from "@/lib/codes";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

async function handler(req, { body, ip }) {
  const email = normalizeEmail(body.email);
  const code = String(body.code ?? "").trim();
  const password = String(body.password ?? "");
  if (!/^\d{6}$/.test(code)) return jsonError("Please enter the 6-digit reset code.", 400);

  const strength = validatePasswordStrength(password, { email });
  if (!strength.ok) {
    return jsonError(strength.problems[0] ?? "Please choose a stronger password.", 400, {
      code: "WEAK_PASSWORD",
      problems: strength.problems,
    });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || user.deletedAt) return jsonError(CODE_ERRORS.expired, 400);
  const result = await consumeCode("reset", { userId: user.id }, code);
  if (!result.ok) return jsonError(CODE_ERRORS[result.reason], result.reason === "locked" ? 429 : 400);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: user.id },
      data: {
        password: await hashPassword(password),
        passwordChangedAt: new Date(),
        emailVerified: true, // they just proved the inbox is theirs
        tokenVersion: { increment: 1 }, // every device is signed out
      },
    }),
    prisma.loginAttempt.deleteMany({ where: { email, success: false } }), // lifts a lock
    prisma.loginAttempt.create({ data: { userId: user.id, email, ip, success: true, reason: "password-reset" } }),
  ]);
  return jsonOk({ message: "Password updated. Sign in with your new password." });
}

export const POST = withApiGuard(handler, { name: "reset-password" });

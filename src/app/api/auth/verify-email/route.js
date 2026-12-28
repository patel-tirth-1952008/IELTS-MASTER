import { prisma } from "@/lib/prisma";
import { issueSession, publicUser, verifyPassword } from "@/lib/auth";
import { normalizeEmail } from "@/lib/security";
import { consumeCode, CODE_ERRORS } from "@/lib/codes";
import { beginAttempt, LOCKED } from "@/lib/loginGuard";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

// Needs the code AND the password: the code proves the inbox, the password
// proves this is the person who signed up, not someone who used their email.
async function handler(req, { body, ip }) {
  const code = String(body.code ?? "").trim();
  if (!/^\d{6}$/.test(code)) return jsonError("Please enter the 6-digit code.", 400);

  // This checks a password too, so it shares the sign-in limit and gives one
  // answer for every way it can fail.
  const email = normalizeEmail(body.email);
  const attempt = await beginAttempt(email, ip, "verify");
  if (!attempt) return jsonError(LOCKED, 429);
  const user = await prisma.user.findUnique({ where: { email } });
  const passwordOk = await verifyPassword(body.password, user?.password);
  if (!user || user.deletedAt || user.emailVerified || !passwordOk) return jsonError(CODE_ERRORS.expired, 400);
  await attempt.succeed(user.id);

  const result = await consumeCode("verify", { userId: user.id }, code);
  if (!result.ok) return jsonError(CODE_ERRORS[result.reason], result.reason === "locked" ? 429 : 400);

  const verified = await prisma.user.update({
    where: { id: user.id },
    data: { emailVerified: true, lastLoginAt: new Date(), lastLoginIp: ip },
  });
  await issueSession(verified);
  return jsonOk({ user: publicUser(verified) });
}

export const POST = withApiGuard(handler, { name: "verify-email" });

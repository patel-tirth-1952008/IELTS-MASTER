import { prisma } from "@/lib/prisma";
import { verifyPassword, issueSession, publicUser } from "@/lib/auth";
import { normalizeEmail } from "@/lib/security";
import { createCode } from "@/lib/codes";
import { mailConfigured, sendVerificationEmail, sendTwoFactorEmail } from "@/lib/mailer";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";
import { beginAttempt, LOCKED } from "@/lib/loginGuard";
import { runMaintenance } from "@/lib/maintenance";

async function handler(req, { body, ip }) {
  const email = normalizeEmail(body.email);
  const password = String(body.password ?? "");
  if (!email || !password) return jsonError("Enter your email and password.", 400);

  const attempt = await beginAttempt(email, ip, "password");
  if (!attempt) return jsonError(LOCKED, 429);
  const user = await prisma.user.findUnique({ where: { email } });
  const valid = await verifyPassword(password, user?.password);
  if (!user || !valid || user.deletedAt) return jsonError("That email and password do not match.", 401);
  await attempt.succeed(user.id);

  // Without a working mail provider nobody could ever receive a code, so these
  // steps only apply when the site can actually send one.
  if (user.twoFactorEnabled && !mailConfigured()) {
    return jsonError("We cannot send your sign-in code right now. Please try again later.", 503);
  }
  if (mailConfigured()) {
    if (!user.emailVerified) {
      const made = await createCode("verify", user.id);
      if (made) await sendVerificationEmail(user.email, made.code);
      return jsonError(made ? "Please confirm your email first. We sent you a new code." : "Please confirm your email with the latest code we sent.", 403, {
        code: "EMAIL_NOT_VERIFIED",
        email: user.email,
      });
    }
    if (user.twoFactorEnabled) {
      const made = await createCode("twoFactor", user.id, { type: "2fa", ip });
      if (!made) return jsonError("Too many sign-in codes for this account. Please try again in an hour.", 429);
      const { delivered } = await sendTwoFactorEmail(user.email, made.code);
      if (!delivered) return jsonError("We could not send your sign-in code. Please try again shortly.", 503);
      return jsonOk({ requires2FA: true, challengeId: made.id, message: "Enter the 6-digit code we emailed you." });
    }
  }

  await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date(), lastLoginIp: ip } });
  await issueSession(user);
  runMaintenance();
  return jsonOk({ user: publicUser(user) });
}

export const POST = withApiGuard(handler, { name: "login" });

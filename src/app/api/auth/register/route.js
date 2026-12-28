import { prisma } from "@/lib/prisma";
import { hashPassword, issueSession, publicUser } from "@/lib/auth";
import { isValidEmail, normalizeEmail, sanitizeName, validatePasswordStrength } from "@/lib/security";
import { createCode } from "@/lib/codes";
import { mailConfigured, sendVerificationEmail } from "@/lib/mailer";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

const EXISTS = "An account with this email already exists. Please sign in.";

async function handler(req, { body }) {
  const name = sanitizeName(body.name);
  const email = normalizeEmail(body.email);
  const password = String(body.password ?? "");
  const targetBand = Number(body.targetBand ?? 7);

  if (!name) return jsonError("Please enter your name.", 400);
  if (!isValidEmail(email)) return jsonError("Please enter a valid email address.", 400);
  if (!(targetBand >= 4 && targetBand <= 9)) return jsonError("Choose a target band between 4 and 9.", 400);
  if (body.consent !== true) {
    return jsonError("Please confirm your age and accept the Terms and Privacy Policy.", 400);
  }
  const strength = validatePasswordStrength(password, { email, name });
  if (!strength.ok) {
    return jsonError(strength.problems[0] ?? "Please choose a stronger password.", 400, {
      code: "WEAK_PASSWORD",
      problems: strength.problems,
    });
  }

  const needsCode = mailConfigured();
  let existing = await prisma.user.findUnique({ where: { email } });
  if (existing?.deletedAt) {
    await prisma.user.delete({ where: { id: existing.id } });
    existing = null;
  }
  if (existing && (existing.emailVerified || !needsCode)) {
    return jsonError(EXISTS, 409, { code: "EMAIL_TAKEN" });
  }

  const data = { name, targetBand, password: await hashPassword(password), passwordChangedAt: new Date() };
  let user;
  try {
    // An unverified sign-up belongs to whoever proves they own the inbox, so
    // the latest attempt replaces the earlier password and ends old sessions.
    user = existing
      ? await prisma.user.update({ where: { id: existing.id }, data: { ...data, tokenVersion: { increment: 1 } } })
      : await prisma.user.create({ data: { ...data, email, stats: { create: {} } } });
  } catch (err) {
    if (err?.code === "P2002") return jsonError(EXISTS, 409, { code: "EMAIL_TAKEN" });
    throw err;
  }

  if (!needsCode) {
    await issueSession(user);
    return jsonOk({ requiresVerification: false, user: publicUser(user) }, 201);
  }

  const made = await createCode("verify", user.id);
  const { delivered } = made ? await sendVerificationEmail(email, made.code) : { delivered: false };
  return jsonOk(
    {
      requiresVerification: true,
      message: delivered
        ? `We emailed a 6-digit code to ${email}.`
        : "Your account is ready, but the email did not go out. Use “Send a new code” in a minute.",
    },
    201
  );
}

export const POST = withApiGuard(handler, { name: "register" });

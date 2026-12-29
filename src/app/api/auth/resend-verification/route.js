import { prisma } from "@/lib/prisma";
import { isValidEmail, normalizeEmail } from "@/lib/security";
import { createCode } from "@/lib/codes";
import { MAIL_DOWN, mailIsDown, sendVerificationEmail } from "@/lib/mailer";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

async function handler(req, { body }) {
  const email = normalizeEmail(body.email);
  if (!isValidEmail(email)) return jsonError("Please enter a valid email address.", 400);

  const user = await prisma.user.findUnique({ where: { email } });
  if (user && !user.emailVerified && !user.deletedAt) {
    const made = await createCode("verify", user.id);
    if (made) sendVerificationEmail(email, made.code); // not awaited: same answer, same speed, for every address
  }
  if (mailIsDown()) return jsonError(MAIL_DOWN, 503);
  return jsonOk({ message: "If that account needs confirming, a new code is on its way." }, 202);
}

export const POST = withApiGuard(handler, { name: "resend-verification" });

import { prisma } from "@/lib/prisma";
import { isValidEmail, normalizeEmail } from "@/lib/security";
import { createCode } from "@/lib/codes";
import { MAIL_DOWN, mailConfigured, mailIsDown, sendPasswordResetEmail } from "@/lib/mailer";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

async function handler(req, { body, ip }) {
  const email = normalizeEmail(body.email);
  if (!isValidEmail(email)) return jsonError("Please enter a valid email address.", 400);
  if (!mailConfigured()) {
    return jsonError("Password reset by email is not available right now. Please use the contact page.", 503);
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (user && !user.deletedAt) {
    const made = await createCode("reset", user.id, { ip });
    if (made) sendPasswordResetEmail(email, made.code); // not awaited: same answer, same speed, for every address
  }
  if (mailIsDown()) return jsonError(MAIL_DOWN, 503);
  return jsonOk({ message: "If an account exists for that email, a reset code is on its way." }, 202);
}

export const POST = withApiGuard(handler, { name: "forgot-password" });

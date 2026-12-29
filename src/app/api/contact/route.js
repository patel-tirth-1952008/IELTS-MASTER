import { SITE } from "@/lib/site";
import { prisma } from "@/lib/prisma";
import { isValidEmail, normalizeEmail, sanitizeText, sanitizeName } from "@/lib/security";
import { sendEmail } from "@/lib/mailer";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function handler(req, { body, ip }) {
  if (body.website) return jsonOk({ message: "Thanks!" }, 201); // honeypot
  const name = sanitizeName(body.name);
  const email = normalizeEmail(body.email);
  const subject = sanitizeText(body.subject, 120);
  const message = sanitizeText(body.message, 4000);
  if (!name) return jsonError("Please enter your name.", 400);
  if (!isValidEmail(email)) return jsonError("Please enter a valid email address.", 400);
  if (message.length < 10) return jsonError("Please write at least 10 characters.", 400);

  await prisma.contactMessage.create({ data: { name, email, subject: subject || null, message, ip } });

  // Also forward it to the site owner's inbox when one is set.
  const inbox = process.env.CONTACT_INBOX || process.env.GMAIL_USER || SITE.contactEmail;
  if (inbox) {
    sendEmail({
      to: inbox,
      subject: `Contact form: ${(subject || "no subject").replace(/[\r\n]+/g, " ")}`,
      html: `<p><b>${esc(name)}</b> (${esc(email)}) wrote:</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    });
  }
  return jsonOk({ message: "Message received. We usually reply within a few days." }, 201);
}

export const POST = withApiGuard(handler, { name: "contact" });

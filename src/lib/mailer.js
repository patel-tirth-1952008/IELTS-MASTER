import { Resend } from "resend";
import nodemailer from "nodemailer";
import { SITE } from "./site";

const TIMEOUT_MS = 12_000;

const timeouts = { connectionTimeout: TIMEOUT_MS, greetingTimeout: TIMEOUT_MS, socketTimeout: TIMEOUT_MS };

// SMTP_URL (any provider, needs MAIL_FROM) or a Gmail app password.
function smtp() {
  const { SMTP_URL, MAIL_FROM, GMAIL_USER: user, GMAIL_APP_PASS: pass } = process.env;
  if (SMTP_URL && MAIL_FROM) {
    return { from: MAIL_FROM, transport: nodemailer.createTransport({ url: SMTP_URL, ...timeouts }) };
  }
  if (user && pass) {
    return {
      from: `"${SITE.name}" <${user}>`,
      transport: nodemailer.createTransport({ service: "gmail", auth: { user, pass }, ...timeouts }),
    };
  }
  return null;
}

// Resend's shared onboarding address only delivers to the account owner, so it
// does not count as working mail for real visitors.
function resendFrom() {
  const from = process.env.MAIL_FROM || "";
  if (!process.env.RESEND_API_KEY || !from || /@resend\.dev/i.test(from)) return null;
  return from;
}

/** True when this deployment can email any visitor. */
export const mailConfigured = () =>
  Boolean(
    (process.env.SMTP_URL && process.env.MAIL_FROM) ||
      (process.env.GMAIL_USER && process.env.GMAIL_APP_PASS) ||
      resendFrom()
  );

export async function sendEmail({ to, subject, html }) {
  const mail = smtp();
  if (mail) {
    try {
      await mail.transport.sendMail({ from: mail.from, to, subject, html });
      return { delivered: true };
    } catch (err) {
      console.error("[mailer] smtp failed:", err?.code ?? err?.message);
    }
  }

  const from = resendFrom();
  if (from) {
    try {
      const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({ from, to, subject, html });
      if (!error) return { delivered: true };
      console.error("[mailer] resend failed:", error.name ?? error.message);
    } catch (err) {
      console.error("[mailer] resend failed:", err?.message);
    }
  }

  // Codes are only ever printed on a developer's own machine.
  if (process.env.NODE_ENV !== "production") {
    console.log(`[mailer] dev only, not sent -> ${to}: ${subject}`);
  }
  return { delivered: false };
}

const layout = (title, body) => `<!doctype html><html><body style="margin:0;background:#FCF9F2;font-family:Arial,sans-serif;color:#1e293b">
<div style="max-width:520px;margin:0 auto;padding:32px 20px"><div style="background:#fff;border:1px solid #EBE3D5;border-radius:12px;padding:28px">
<p style="margin:0 0 20px;font-weight:bold;color:#B45309">IELTS Master</p><h1 style="margin:0 0 12px;font-size:20px">${title}</h1>${body}</div></div></body></html>`;

const codeBox = (code) =>
  `<p style="font-size:30px;font-weight:bold;letter-spacing:6px;text-align:center;background:#FEF3C7;border-radius:8px;padding:14px;margin:20px 0">${code}</p>`;

export const sendVerificationEmail = (to, code) =>
  sendEmail({
    to,
    subject: `${code} is your IELTS Master verification code`,
    html: layout("Confirm your email", `<p>Enter this code to activate your account. It expires in 15 minutes.</p>${codeBox(code)}<p style="color:#64748b;font-size:13px">If you did not create an account, ignore this email.</p>`),
  });

export const sendPasswordResetEmail = (to, code) =>
  sendEmail({
    to,
    subject: `${code} is your IELTS Master password reset code`,
    html: layout("Reset your password", `<p>Enter this code with your new password. It expires in 20 minutes.</p>${codeBox(code)}<p><a href="${SITE.url}/reset-password" style="color:#B45309;font-weight:bold">Open the reset page</a></p><p style="color:#64748b;font-size:13px">If you did not ask for this, ignore this email. Your password has not changed.</p>`),
  });

export const sendTwoFactorEmail = (to, code) =>
  sendEmail({
    to,
    subject: `${code} is your IELTS Master sign-in code`,
    html: layout("Finish signing in", `<p>Enter this code to finish signing in. It expires in 10 minutes.</p>${codeBox(code)}<p style="color:#64748b;font-size:13px">If this was not you, change your password now.</p>`),
  });

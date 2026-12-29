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

// tools/gmail-relay.gs: a script in the owner's Google account that sends over
// HTTPS. Render's free plan blocks the SMTP ports, so this is the way there.
function relay() {
  const { GMAIL_RELAY_URL: url, GMAIL_RELAY_SECRET: secret } = process.env;
  return url?.startsWith("https://") && secret ? { url: url.trim(), secret: secret.trim() } : null;
}

async function sendByRelay({ url, secret }, message) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, name: SITE.name, ...message }),
    signal: AbortSignal.timeout(20_000), // Google can be slow on the first call
  });
  const result = await res.json().catch(() => ({ error: "not JSON" })); // a sign-in page means the script is not public
  if (!result.ok) throw new Error(result.error || "unknown");
}

/** True when this deployment can email any visitor. */
export const mailConfigured = () =>
  Boolean(
    relay() ||
      resendFrom() ||
      (process.env.SMTP_URL && process.env.MAIL_FROM) ||
      (process.env.GMAIL_USER && process.env.GMAIL_APP_PASS)
  );

let failedAt = 0;
/** True for ten minutes after every way of sending failed. The same for all visitors, so it says nothing about one address. */
export const mailIsDown = () => Date.now() - failedAt < 10 * 60_000;
export const MAIL_DOWN = "Our email is not working right now, so the code may not arrive. Please try again later, or practise reading and listening without an account.";

export async function sendEmail({ to, subject, html }) {
  const ways = [];
  const script = relay();
  if (script) ways.push(["relay", () => sendByRelay(script, { to, subject, html })]);
  const from = resendFrom();
  if (from) {
    ways.push(["resend", async () => {
      const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({ from, to, subject, html });
      if (error) throw new Error(error.name ?? error.message);
    }]);
  }
  const mail = smtp();
  if (mail) ways.push(["smtp", () => mail.transport.sendMail({ from: mail.from, to, subject, html })]);

  for (const [name, send] of ways) {
    try {
      await send();
      failedAt = 0;
      return { delivered: true };
    } catch (err) {
      console.error(`[mailer] ${name} failed:`, err?.code ?? err?.message);
      // A refused address (5xx) is that visitor's typo, not a broken mailer.
      if (!(err?.responseCode >= 500 && err?.command === "RCPT TO")) failedAt = Date.now();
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

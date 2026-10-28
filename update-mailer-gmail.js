const fs = require("fs");
const path = "src/lib/mailer.js";

const code = `import { Resend } from "resend";
import nodemailer from "nodemailer";

function getGmailTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASS;
  if (!user || !pass) return null;
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

export async function sendEmail({ to, subject, body, html }) {
  const content = html || body || "";
  const recipient = Array.isArray(to) ? to.join(", ") : to;

  // 1. Try Gmail SMTP (Sends to ANY recipient for free)
  const gmailTransporter = getGmailTransporter();
  if (gmailTransporter) {
    try {
      const fromAddress = \`"IELTS Master" <\${process.env.GMAIL_USER}>\`;
      const info = await gmailTransporter.sendMail({
        from: fromAddress,
        to: recipient,
        subject: subject,
        html: content.includes("<")
          ? content
          : "<div style=\\"font-family: sans-serif; padding: 20px;\\">" + content.replace(/\\n/g, "<br/>") + "</div>",
      });
      console.log("? [MAILER: GMAIL SUCCESS] Sent to:", recipient, "MsgId:", info.messageId);
      return { success: true, delivered: true, provider: "gmail", data: info };
    } catch (error) {
      console.error("? [MAILER: GMAIL ERROR]", error?.message);
    }
  }

  // 2. Fallback to Resend API
  if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "your_resend_api_key_here") {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const data = await resend.emails.send({
        from: "IELTS Master <onboarding@resend.dev>",
        to: Array.isArray(to) ? to : [to],
        subject: subject,
        html: content.includes("<")
          ? content
          : "<div style=\\"font-family: sans-serif; padding: 20px;\\">" + content.replace(/\\n/g, "<br/>") + "</div>",
      });
      console.log("? [MAILER: RESEND SUCCESS] ID:", data?.id);
      return { success: true, delivered: true, provider: "resend", data };
    } catch (error) {
      console.error("? [MAILER: RESEND ERROR]", error?.message);
      return { success: false, delivered: false, provider: "resend", error: error?.message };
    }
  }

  // 3. Dev Mock Mode
  console.log("\\n--------------------------------------------------");
  console.log("?? [MAILER: DEV MOCK MODE]");
  console.log("To:", recipient);
  console.log("Subject:", subject);
  console.log("--------------------------------------------------\\n");
  return { success: true, delivered: false, mocked: true, provider: "mock" };
}

export async function sendVerificationEmail(to, code) {
  const subject = code + " is your IELTS Master verification code";
  const html = \`<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #4F46E5; margin-bottom: 20px;">Verify Your IELTS Master Account</h2>
      <p style="font-size: 16px; color: #333;">Your 6-digit verification code is:</p>
      <div style="background-color: #F3F4F6; padding: 15px; border-radius: 6px; font-size: 28px; font-weight: bold; letter-spacing: 4px; text-align: center; color: #1F2937; margin: 20px 0;">
        \${code}
      </div>
      <p style="font-size: 14px; color: #6B7280;">This code will expire in 15 minutes.</p>
    </div>\`;
  return sendEmail({ to, subject, body: html, html });
}

export async function sendPasswordResetEmail(to, resetToken) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const resetUrl = appUrl + "/reset-password?token=" + resetToken;
  const subject = resetToken + " is your IELTS Master password reset code";
  const html = \`<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #4F46E5; margin-bottom: 15px;">Password Reset Request</h2>
      <div style="background-color: #EEF2FF; border: 1px solid #C7D2FE; padding: 16px; border-radius: 8px; font-size: 32px; font-weight: bold; letter-spacing: 6px; text-align: center; color: #3730A3; margin: 20px 0;">
        \${resetToken}
      </div>
      <p style="font-size: 14px; color: #4B5563; text-align: center; margin-bottom: 20px;">Enter this code on the website.</p>
      <div style="text-align: center; margin: 15px 0;">
        <a href="\${resetUrl}" style="background-color: #4F46E5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Reset Password</a>
      </div>
    </div>\`;
  return sendEmail({ to, subject, body: html, html });
}
\`;

fs.writeFileSync(path, code, "utf8");
console.log("Mailer successfully updated!");


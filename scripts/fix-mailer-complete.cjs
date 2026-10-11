const fs = require('fs');
const path = require('path');

const mailerCode = `import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({ to, subject, body, html }) {
  const content = html || body || '';

  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'your_resend_api_key_here') {
    console.log('\\n--------------------------------------------------');
    console.log('📧 [MAILER: DEV MOCK MODE]');
    console.log('To:', to);
    console.log('Subject:', subject);
    console.log('Body:', content);
    console.log('--------------------------------------------------\\n');
    return { success: true, mocked: true };
  }

  try {
    // Resend Free Tier requires onboarding@resend.dev until custom domain is verified
    const fromAddress = 'IELTS Master <onboarding@resend.dev>';

    const data = await resend.emails.send({
      from: fromAddress,
      to: Array.isArray(to) ? to : [to],
      subject: subject,
      html: content.includes('<') 
        ? content 
        : '<div style="font-family: sans-serif; padding: 20px;">' + content.replace(/\\n/g, '<br/>') + '</div>',
    });

    console.log('✅ [MAILER: SUCCESS] Email sent via Resend ID:', data?.id);
    return { success: true, data };
  } catch (error) {
    console.error('❌ [MAILER: ERROR] Failed to send email:', error);
    return { success: false, error: error?.message || 'Email sending failed' };
  }
}

export async function sendVerificationEmail(to, code) {
  const subject = code + ' is your IELTS Master verification code';
  const html = \`
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #4F46E5; margin-bottom: 20px;">Verify Your IELTS Master Account</h2>
      <p style="font-size: 16px; color: #333;">Your 6-digit verification code is:</p>
      <div style="background-color: #F3F4F6; padding: 15px; border-radius: 6px; font-size: 28px; font-weight: bold; letter-spacing: 4px; text-align: center; color: #1F2937; margin: 20px 0;">
        \${code}
      </div>
      <p style="font-size: 14px; color: #6B7280;">This code will expire in 15 minutes. If you did not request this, please ignore this email.</p>
    </div>
  \`;
  return sendEmail({ to, subject, body: html, html });
}

export async function sendPasswordResetEmail(to, resetToken) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const resetUrl = appUrl + '/reset-password?token=' + resetToken;
  const subject = 'Reset your IELTS Master password';
  const html = \`
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #4F46E5; margin-bottom: 20px;">Password Reset Request</h2>
      <p style="font-size: 16px; color: #333;">Click the button below to reset your password:</p>
      <div style="text-align: center; margin: 25px 0;">
        <a href="\${resetUrl}" style="background-color: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Reset Password</a>
      </div>
      <p style="font-size: 14px; color: #6B7280;">Or copy and paste this URL into your browser:<br/><a href="\${resetUrl}">\${resetUrl}</a></p>
      <p style="font-size: 14px; color: #6B7280; margin-top: 20px;">This link expires in 15 minutes.</p>
    </div>
  \`;
  return sendEmail({ to, subject, body: html, html });
}
`;

fs.writeFileSync('src/lib/mailer.js', mailerCode, 'utf8');
console.log('✅ Cleanly wrote src/lib/mailer.js with all required exports & Resend support');

console.log('\n🧹 Clearing cache...\n');
fs.rmSync('.next', { recursive: true, force: true });
console.log('✅ Deleted .next folder');


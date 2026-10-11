const fs = require('fs');
const path = require('path');

const mailerCode = `import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({ to, subject, body }) {
  // If no key is set, log to console (Dev Mode)
  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'your_resend_api_key_here') {
    console.log('--------------------------------------------');
    console.log('[MAILER: MOCK MODE] No API Key detected.');
    console.log('To:', to);
    console.log('Subject:', subject);
    console.log('Body:', body);
    console.log('--------------------------------------------');
    return { success: true, mocked: true };
  }

  try {
    const data = await resend.emails.send({
      from: 'IELTS Master <onboarding@resend.dev>',
      to: [to],
      subject: subject,
      html: body,
    });
    console.log('[MAILER: SUCCESS] Email sent via Resend:', data.id);
    return { success: true, data };
  } catch (error) {
    console.error('[MAILER: ERROR] Failed to send email:', error.message);
    return { success: false, error: error.message };
  }
}
`;

const libDir = path.join(process.cwd(), 'src', 'lib');
if (!fs.existsSync(libDir)) fs.mkdirSync(libDir, { recursive: true });
fs.writeFileSync(path.join(libDir, 'mailer.js'), mailerCode, 'utf8');
console.log('✅ Created src/lib/mailer.js');

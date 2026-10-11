const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');
const { Resend } = require('resend');

// Load .env
const envPath = path.join(process.cwd(), '.env');
if (fs.existsSync(envPath)) {
  const envConfig = fs.readFileSync(envPath, 'utf8');
  for (const line of envConfig.split('\n')) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || '';
      if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
      if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
      process.env[key] = value;
    }
  }
}

async function main() {
  console.log('\n================================────────────────');
  console.log('📧 TESTING RESEND EMAIL & CLEANING TEST USERS');
  console.log('================================────────────────\n');

  const apiKey = process.env.RESEND_API_KEY;
  console.log('🔑 Checking RESEND_API_KEY...');
  if (!apiKey || apiKey === 'your_resend_api_key_here') {
    console.error('❌ ERROR: RESEND_API_KEY is missing in your .env file!');
    console.error('👉 Open .env and add: RESEND_API_KEY="re_1234567..."');
    process.exit(1);
  }
  console.log('✅ RESEND_API_KEY found:', apiKey.slice(0, 7) + '...');

  // 1. Direct Email Test
  console.log('\n📤 Sending direct test email via Resend...');
  const resend = new Resend(apiKey);
  try {
    // Get account email from resend or send test
    const testResult = await resend.emails.send({
      from: 'IELTS Master <onboarding@resend.dev>',
      to: 'delivered@resend.dev', // Resend safe sink test address
      subject: 'Test Email - IELTS Master Setup Check',
      html: '<h2>Your Resend API Key is 100% working!</h2>',
    });
    console.log('✅ TEST EMAIL SUCCESSFUL! Resend ID:', testResult.data?.id || testResult);
  } catch (err) {
    console.error('❌ Resend API Error:', err.message);
    if (err.message.includes('API key')) {
      console.error('👉 Please double check your RESEND_API_KEY in .env');
    }
  }

  // 2. Clear test users from database to prevent 409 Conflicts
  console.log('\n🧹 Clearing old test users from database...');
  const prisma = new PrismaClient();
  try {
    const deleted = await prisma.user.deleteMany({
      where: {
        email: {
          contains: 'test',
        },
      },
    });
    console.log(`✅ Cleared ${deleted.count} test user(s) from database so you can re-register freshly!`);
  } catch (err) {
    console.warn('⚠️ Note when clearing test users:', err.message);
  } finally {
    await prisma.$disconnect();
  }

  console.log('\n✨ Diagnostic complete! Now restart server with `npm run dev` and try registering.');
}

main();

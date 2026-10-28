const fs = require('fs');
const path = require('path');

try {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const envConfig = fs.readFileSync(envPath, 'utf8');
    for (const line of envConfig.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const [key, ...valueParts] = trimmed.split('=');
      if (key && valueParts.length > 0) {
        process.env[key.trim()] = valueParts.join('=').trim().replace(/^["']|["']$/g, '');
      }
    }
  }
} catch (e) {}

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const TARGET_EMAIL = 'dhvanitpatel521@gmail.com';

async function main() {
  try {
    const user = await prisma.user.findUnique({ where: { email: TARGET_EMAIL } });
    if (!user) {
      console.log(`\n? Account ${TARGET_EMAIL} is already clean/deleted.\n`);
      return;
    }
    await prisma.emailVerification.deleteMany({ where: { userId: user.id } }).catch(() => {});
    await prisma.loginAttempt.deleteMany({ where: { userId: user.id } }).catch(() => {});
    await prisma.submission.deleteMany({ where: { userId: user.id } }).catch(() => {});
    await prisma.user.delete({ where: { id: user.id } });
    console.log(`\n? Successfully deleted account ${TARGET_EMAIL} from database!\n`);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await prisma.$disconnect();
  }
}
main();

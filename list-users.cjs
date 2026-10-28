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
        const val = valueParts.join('=').trim().replace(/^["']|["']$/g, '');
        process.env[key.trim()] = val;
      }
    }
  }
} catch (e) {}

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    const users = await prisma.user.findMany({
      select: { email: true, emailVerified: true, name: true, createdAt: true },
      orderBy: { createdAt: 'desc' }
    });
    console.log('\n================ EXISTING USERS IN DATABASE ================');
    if (users.length === 0) {
      console.log('No users found in database.');
    } else {
      users.forEach((u, i) => {
        console.log(`${i + 1}. Email: ${u.email} | Name: ${u.name} | Verified: ${u.emailVerified}`);
      });
    }
    console.log('===========================================================\n');
  } catch (err) {
    console.error('Error querying database:', err.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();

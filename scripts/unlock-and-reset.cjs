const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function run() {
  const email = 'tirpatel007@gmail.com';
  const newPassword = 'Password123!';
  const hashedPassword = await bcrypt.hash(newPassword, 12);

  const updated = await prisma.user.updateMany({
    where: { email },
    data: {
      password: hashedPassword,
      deletedAt: null,
      emailVerified: true
    }
  });

  console.log(`? Reset password for ${email}. (${updated.count} record updated)`);
  console.log('\n--- LOGIN CREDENTIALS ---');
  console.log(`Email: ${email}`);
  console.log(`Password: ${newPassword}`);
  console.log('-------------------------\n');

  await prisma.$disconnect();
}

run();

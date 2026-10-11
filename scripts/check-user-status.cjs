const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  const users = await prisma.user.findMany({
    select: { id: true, email: true, emailVerified: true, deletedAt: true, createdAt: true }
  });
  console.log('=== REGISTERED USERS IN DATABASE ===');
  console.dir(users, { depth: null });
  await prisma.$disconnect();
}

check();

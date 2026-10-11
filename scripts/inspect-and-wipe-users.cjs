const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

// Load .env variables
const envPath = path.join(process.cwd(), '.env');
if (fs.existsSync(envPath)) {
  const envConfig = fs.readFileSync(envPath, 'utf8');
  for (const line of envConfig.split('\n')) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      let value = match[2] || '';
      if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
      if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
      process.env[match[1]] = value;
    }
  }
}

async function main() {
  const prisma = new PrismaClient();
  console.log('\n================================────────────────');
  console.log('🔍 INSPECTING DATABASE USERS');
  console.log('================================────────────────\n');

  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, name: true, createdAt: true },
    });

    console.log(`Found ${users.length} user(s) currently in the database:\n`);
    users.forEach((u, i) => {
      console.log(`  ${i + 1}. Email: "${u.email}" | Name: "${u.name}" | Created: ${u.createdAt}`);
    });

    console.log('\n🧹 Deleting ALL users from database to allow fresh registration...');
    const deleted = await prisma.user.deleteMany({});
    console.log(`✅ Successfully deleted ${deleted.count} user record(s).`);
    console.log('\nDatabase is now 100% clean!');
  } catch (err) {
    console.error('❌ Database error:', err.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();

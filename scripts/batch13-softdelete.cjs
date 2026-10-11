const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function write(p, c) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, c, 'utf8');
  console.log('✅ Wrote', p);
}
function read(p) { return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''; }

console.log('\n🔒 BATCH 13 — Soft Delete & Exam Exit Guards\n');

// 1. Update prisma/schema.prisma to include deletedAt
const schemaPath = 'prisma/schema.prisma';
let schema = read(schemaPath);
if (schema && !schema.includes('deletedAt')) {
  schema = schema.replace(
    /model User \{([\s\S]*?)\}/,
    (match, inner) => {
      if (inner.includes('deletedAt')) return match;
      return `model User {${inner}  deletedAt     DateTime?\n}`;
    }
  );
  write(schemaPath, schema);
  console.log('✅ Added deletedAt field to User schema');
} else {
  console.log('ℹ️  deletedAt already in schema');
}

// Push schema changes to Neon DB
try {
  console.log('\n🔄 Syncing schema with database (npx prisma db push)...');
  execSync('npx prisma db push', { stdio: 'inherit' });
  console.log('✅ Database schema updated successfully!');
} catch (e) {
  console.warn('⚠️  Prisma db push warning:', e.message);
}

// 2. Update /api/account/delete/route.js to perform Soft Delete
const deletePath = 'src/app/api/account/delete/route.js';
const deleteCode = [
  "import { NextResponse } from 'next/server';",
  "import { requireAuth } from '@/lib/auth';",
  "import { prisma } from '@/lib/prisma';",
  "import { methodGuard } from '@/lib/methodGuard';",
  "import { responseJitter } from '@/lib/antiEnum';",
  "",
  "export async function POST(req) {",
  "  const methodBlock = methodGuard(req, ['POST']);",
  "  if (methodBlock) return methodBlock;",
  "  await responseJitter();",
  "",
  "  const auth = await requireAuth(req);",
  "  if (auth instanceof NextResponse) return auth;",
  "  const user = auth;",
  "",
  "  try {",
  "    const body = await req.json().catch(() => ({}));",
  "    const { confirmation } = body;",
  "",
  "    if (confirmation !== 'DELETE') {",
  "      return NextResponse.json({ error: 'Please type DELETE to confirm account deletion.' }, { status: 400 });",
  "    }",
  "",
  "    // Perform Soft Delete (mark deletedAt instead of erasing row)",
  "    await prisma.user.update({",
  "      where: { id: user.id },",
  "      data: { deletedAt: new Date() },",
  "    });",
  "",
  "    const response = NextResponse.json({ message: 'Account soft-deleted successfully. You have been logged out.' });",
  "    response.cookies.delete('ielts_token');",
  "    return response;",
  "  } catch (err) {",
  "    console.error('Soft delete error:', err);",
  "    return NextResponse.json({ error: 'Failed to delete account. Please try again.' }, { status: 500 });",
  "  }",
  "}"
].join('\n');

write(deletePath, deleteCode);

// 3. Update /api/auth/login/route.js to reject soft-deleted accounts
const loginPath = 'src/app/api/auth/login/route.js';
let loginCode = read(loginPath);
if (loginCode && !loginCode.includes('user.deletedAt')) {
  loginCode = loginCode.replace(
    /if\s*\(!user\s*\|\|\s*!user\.passwordHash\)\s*\{/,
    `if (!user || !user.passwordHash || user.deletedAt) {`
  );
  write(loginPath, loginCode);
  console.log('✅ Updated login route to reject soft-deleted accounts');
}

// 4. Create reusable Exam Exit Guard Hook (src/hooks/useTestGuard.js)
const hookCode = [
  "import { useEffect } from 'react';",
  "",
  "export function useTestGuard(isTestActive = true) {",
  "  useEffect(() => {",
  "    if (!isTestActive) return;",
  "",
  "    const handleBeforeUnload = (e) => {",
  "      e.preventDefault();",
  "      e.returnValue = 'Are you sure you want to leave? Your test progress will be lost.';",
  "      return e.returnValue;",
  "    };",
  "",
  "    window.addEventListener('beforeunload', handleBeforeUnload);",
  "    return () => window.removeEventListener('beforeunload', handleBeforeUnload);",
  "  }, [isTestActive]);",
  "}",
  ""
].join('\n');

write('src/hooks/useTestGuard.js', hookCode);

console.log('\n🧹 Clearing build cache & compiling...\n');
fs.rmSync('.next', { recursive: true, force: true });


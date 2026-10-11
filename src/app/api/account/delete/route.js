import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { methodGuard } from '@/lib/methodGuard';
import { responseJitter } from '@/lib/antiEnum';

export async function POST(req) {
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;
  await responseJitter();

  const auth = await requireAuth(req);
  if (auth instanceof NextResponse) return auth;
  const user = auth;

  try {
    const body = await req.json().catch(() => ({}));
    const { confirmation } = body;

    if (confirmation !== 'DELETE') {
      return NextResponse.json({ error: 'Please type DELETE to confirm account deletion.' }, { status: 400 });
    }

    // Perform Soft Delete (mark deletedAt instead of erasing row)
    await prisma.user.update({
      where: { id: user.id },
      data: { deletedAt: new Date() },
    });

    const response = NextResponse.json({ message: 'Account soft-deleted successfully. You have been logged out.' });
    response.cookies.delete('ielts_token');
    return response;
  } catch (err) {
    console.error('Soft delete error:', err);
    return NextResponse.json({ error: 'Failed to delete account. Please try again.' }, { status: 500 });
  }
}
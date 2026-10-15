import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { recalculateUserStats } from '@/lib/userStats';

export async function GET(req) {
  const user = await getSessionUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  
  const { searchParams } = new URL(req.url);
  const examId = searchParams.get('examId');
  if (!examId) return NextResponse.json({ error: 'Missing examId' }, { status: 400 });

  const sub = await prisma.submission.findFirst({
    where: { userId: user.id, examId },
    orderBy: { createdAt: 'desc' }
  });
  
  return NextResponse.json({ submission: sub });
}

export async function DELETE(req) {
  const user = await getSessionUser(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  
  const { searchParams } = new URL(req.url);
  const examId = searchParams.get('examId');
  if (!examId) return NextResponse.json({ error: 'Missing examId' }, { status: 400 });

  await prisma.submission.deleteMany({
    where: { userId: user.id, examId }
  });

  const stats = await recalculateUserStats(user.id);
  return NextResponse.json({ success: true, stats });
}

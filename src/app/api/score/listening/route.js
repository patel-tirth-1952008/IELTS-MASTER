import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";
import { prisma } from "@/lib/prisma";
import { methodGuard } from '@/lib/methodGuard';

const limiter = rateLimit({ windowMs: 60 * 1000, max: 20 });

export async function POST(req) {
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;
  try {
    const rateErr = await limiter(req);
    if (rateErr) return rateErr;

    const user = await requireAuth(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await req.json();
    const { examId, score, totalQuestions = 40 } = body;

    const rawScore = Number(score) || 0;
    let band = 5.0;
    if (rawScore >= 39) band = 9.0;
    else if (rawScore >= 37) band = 8.5;
    else if (rawScore >= 35) band = 8.0;
    else if (rawScore >= 32) band = 7.5;
    else if (rawScore >= 30) band = 7.0;
    else if (rawScore >= 26) band = 6.5;
    else if (rawScore >= 23) band = 6.0;
    else if (rawScore >= 18) band = 5.5;

    if (prisma) {
      await prisma.testResult.create({
        data: {
          userId: user.id,
          examId: examId || "listening-test",
          examType: "listening",
          score: band,
          details: { rawScore, totalQuestions }
        }
      });
    }

    return NextResponse.json({ band, rawScore, totalQuestions, success: true });
  } catch (err) {
    console.error("Score listening error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

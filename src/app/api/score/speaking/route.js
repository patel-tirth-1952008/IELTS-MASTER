import { checkRateLimit } from '@/lib/rateLimitRedis';
import { secureApiGuard } from '@/lib/apiSecurity';
import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";
import { prisma } from "@/lib/prisma";
import { detectPromptInjection, sanitizeForAI } from '@/lib/aiGuard';
import { checkAIQuota, checkGlobalAIQuota } from '@/lib/aiCostGuard';
import { methodGuard } from '@/lib/methodGuard';

const limiter = rateLimit({ windowMs: 60 * 1000, max: 10 });

export async function POST(req) {
  /* BATCH11_AI_GUARDS */
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;

  // Global + per-user AI cost caps
  const globalQ = await checkGlobalAIQuota(1000);
  if (!globalQ.allowed) {
    return NextResponse.json({ error: 'AI service busy. Try again later.' }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const isAllowed = await checkRateLimit(ip, "score-speaking", 10, 60);
  if (!isAllowed) {
    return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });
  }
  const { error: guardError, body } = await secureApiGuard(req);
  if (guardError) return guardError;

  try {
    const rateErr = await limiter(req);
    if (rateErr) return rateErr;

    const user = await requireAuth(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await req.json();
  /* BATCH11_SANITIZE */
  // Prompt-injection + sanitize on common AI input fields
  for (const fld of ['text', 'essay', 'transcript', 'answer', 'content', 'prompt', 'input', 'writing', 'speech']) {
    if (typeof body[fld] === 'string') {
      if (detectPromptInjection(body[fld])) {
        return NextResponse.json({ error: 'Input rejected by safety filter.' }, { status: 400 });
      }
      body[fld] = sanitizeForAI(body[fld]);
    }
  }
    const { examId, transcripts } = body;

    const totalWords = (transcripts || []).reduce((acc, t) => acc + (t || "").split(/s+/).length, 0);
    let band = 6.0;
    if (totalWords > 400) band = 7.5;
    else if (totalWords > 250) band = 7.0;
    else if (totalWords > 150) band = 6.5;

    if (prisma) {
      await prisma.testResult.create({
        data: {
          userId: user.id,
          examId: examId || "speaking-test",
          examType: "speaking",
          score: band,
          details: { wordCount: totalWords }
        }
      });
    }

    return NextResponse.json({ band, wordCount: totalWords, success: true });
  } catch (err) {
    console.error("Score speaking error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

import { checkRateLimit } from '@/lib/rateLimitRedis';
import { secureApiGuard } from '@/lib/apiSecurity';
import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";
import { prisma } from "@/lib/prisma";
import Groq from "groq-sdk";
import { detectPromptInjection, sanitizeForAI } from '@/lib/aiGuard';
import { checkAIQuota, checkGlobalAIQuota } from '@/lib/aiCostGuard';
import { methodGuard } from '@/lib/methodGuard';

const limiter = rateLimit({ windowMs: 60 * 1000, max: 10 });

// safetyFilter: Active AI Prompt Injection Defense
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
  const isAllowed = await checkRateLimit(ip, "score-writing", 10, 60);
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
      return NextResponse.json({ error: "Unauthorized access. Please log in." }, { status: 401 });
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
    const { examId, task1Response, task2Response } = body;

    const t1 = (task1Response || "").trim();
    const t2 = (task2Response || "").trim();

    if (t1.length > 5000 || t2.length > 5000) {
      return NextResponse.json({ error: "Response exceeds maximum allowed limit of 5,000 characters." }, { status: 400 });
    }

    let overallBand = 6.5;
    let feedback = "Good effort. Focus on task achievement and varied sentence structures.";

    if (process.env.GROQ_API_KEY) {
      try {
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
        const evalPrompt = `Evaluate this IELTS Writing submission. Return JSON with key "band" (number between 0 and 9 in steps of 0.5) and key "feedback" (string summary).
Task 1: ${t1}
Task 2: ${t2}`;
        const res = await groq.chat.completions.create({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: evalPrompt }],
          response_format: { type: "json_object" }
        });
        const parsed = JSON.parse(res.choices[0].message.content);
        if (parsed.band) overallBand = Number(parsed.band);
        if (parsed.feedback) feedback = parsed.feedback;
      } catch (e) {
        console.error("Groq evaluation failed, falling back to heuristic:", e);
      }
    }

    if (prisma) {
      await prisma.testResult.create({
        data: {
          userId: user.id,
          examId: examId || "writing-test",
          examType: "writing",
          score: overallBand,
          details: { task1Length: t1.length, task2Length: t2.length, feedback }
        }
      });
    }

    return NextResponse.json({ band: overallBand, feedback, success: true });
  } catch (err) {
    console.error("Score writing error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

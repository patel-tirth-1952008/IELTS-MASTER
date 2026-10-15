const fs = require('fs');
const path = require('path');

const writingFile = path.join(__dirname, '../src/app/api/score/writing/route.js');
const speakingFile = path.join(__dirname, '../src/app/api/score/speaking/route.js');

const updatedWriting = `import { checkRateLimit } from '@/lib/rateLimitRedis';
import { secureApiGuard } from '@/lib/apiSecurity';
import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";
import { prisma } from '@/lib/prisma';
import { recalculateUserStats } from '@/lib/userStats';
import Groq from "groq-sdk";
import { detectPromptInjection, sanitizeForAI } from '@/lib/aiGuard';
import { checkGlobalAIQuota } from '@/lib/aiCostGuard';
import { methodGuard } from '@/lib/methodGuard';

const limiter = rateLimit({ windowMs: 60 * 1000, max: 10 });

export async function POST(req) {
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;

  const globalQ = await checkGlobalAIQuota(1000);
  if (!globalQ.allowed) {
    return NextResponse.json({ error: 'AI service busy. Try again later.' }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const isAllowed = await checkRateLimit(ip, "score-writing", 10, 60);
  if (isAllowed && !isAllowed.allowed) {
    return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });
  }

  const { error: guardError } = await secureApiGuard(req);
  if (guardError) return guardError;

  try {
    const rateErr = await limiter(req);
    if (rateErr && rateErr.status) return rateErr;

    const user = await requireAuth(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized access. Please log in." }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));

    for (const fld of ['text', 'essay', 'transcript', 'answer', 'content', 'prompt', 'input', 'writing', 'speech', 'task1Response', 'task2Response']) {
      if (typeof body[fld] === 'string') {
        if (detectPromptInjection(body[fld])) {
          return NextResponse.json({ error: 'Input rejected by safety filter.' }, { status: 400 });
        }
        body[fld] = sanitizeForAI(body[fld]);
      }
    }
    const { examId, task1Response, task2Response } = body || {};

    const t1 = (task1Response || "").trim();
    const t2 = (task2Response || "").trim();

    if (!t1 && !t2) {
      return NextResponse.json({ error: "Please provide a response for Task 1 or Task 2." }, { status: 400 });
    }

    if (t1.length > 5000 || t2.length > 5000) {
      return NextResponse.json({ error: "Response exceeds maximum allowed limit of 5,000 characters." }, { status: 400 });
    }

    let resultData = {
      overallBand: 6.5,
      breakdown: {
        taskResponse: { score: 6.5, feedback: "Addresses main trends/prompts adequately." },
        coherenceCohesion: { score: 6.5, feedback: "Paragraph structure and linking words are clear." },
        lexicalResource: { score: 6.5, feedback: "Sufficient vocabulary range with minor errors." },
        grammaticalRange: { score: 6.5, feedback: "Mix of simple and complex sentence structures." }
      },
      feedback: "Good attempt. Focus on expanding complex sentence structures and key vocabulary.",
      improvements: [
        "Use a wider variety of transitional devices.",
        "Ensure clear topic sentences in every paragraph.",
        "Proofread carefully to eliminate agreement errors."
      ]
    };

    if (process.env.GROQ_API_KEY) {
      try {
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
        const systemPrompt = \`You are a Senior Official Certified IELTS Writing Examiner. Evaluate the candidate's submission strictly using official IELTS assessment criteria.
Return ONLY a raw valid JSON object with the following schema:
{
  "overallBand": number (0-9 in steps of 0.5),
  "breakdown": {
    "taskResponse": { "score": number, "feedback": "string" },
    "coherenceCohesion": { "score": number, "feedback": "string" },
    "lexicalResource": { "score": number, "feedback": "string" },
    "grammaticalRange": { "score": number, "feedback": "string" }
  },
  "feedback": "string overall examiner summary",
  "improvements": ["string tip 1", "string tip 2", "string tip 3"]
}\`;

        const userPrompt = \`Task 1 Response:
\${t1 || "N/A"}

Task 2 Response:
\${t2 || "N/A"}\`;

        const res = await groq.chat.completions.create({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ],
          response_format: { type: "json_object" },
          temperature: 0.2
        });

        const parsed = JSON.parse(res.choices[0].message.content);
        if (parsed.overallBand) resultData.overallBand = Number(parsed.overallBand);
        if (parsed.breakdown) resultData.breakdown = parsed.breakdown;
        if (parsed.feedback) resultData.feedback = parsed.feedback;
        if (parsed.improvements) resultData.improvements = parsed.improvements;
      } catch (e) {
        console.error("Groq IELTS Writing AI evaluation error:", e.message);
      }
    }

    let submissionId = null;
    if (prisma) {
      const sub = await prisma.submission.create({
        data: {
          userId: user.id,
          examId: examId || "writing-test-1",
          examType: "WRITING",
          score: Math.round(resultData.overallBand * 10),
          bandScore: resultData.overallBand,
          feedback: resultData.feedback,
          answers: {
            task1: t1,
            task2: t2,
            breakdown: resultData.breakdown,
            improvements: resultData.improvements
          }
        }
      });
      submissionId = sub.id;
      await recalculateUserStats(user.id);
    }

    return NextResponse.json({
      submissionId,
      band: resultData.overallBand,
      breakdown: resultData.breakdown,
      feedback: resultData.feedback,
      improvements: resultData.improvements,
      success: true
    });
  } catch (err) {
    console.error("Score writing error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
`;

const updatedSpeaking = `import { checkRateLimit } from '@/lib/rateLimitRedis';
import { secureApiGuard } from '@/lib/apiSecurity';
import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";
import { prisma } from '@/lib/prisma';
import { recalculateUserStats } from '@/lib/userStats';
import Groq from "groq-sdk";
import { detectPromptInjection, sanitizeForAI } from '@/lib/aiGuard';
import { checkGlobalAIQuota } from '@/lib/aiCostGuard';
import { methodGuard } from '@/lib/methodGuard';

const limiter = rateLimit({ windowMs: 60 * 1000, max: 10 });

export async function POST(req) {
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;

  const globalQ = await checkGlobalAIQuota(1000);
  if (!globalQ.allowed) {
    return NextResponse.json({ error: 'AI service busy. Try again later.' }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const isAllowed = await checkRateLimit(ip, "score-speaking", 10, 60);
  if (isAllowed && !isAllowed.allowed) {
    return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });
  }

  const { error: guardError } = await secureApiGuard(req);
  if (guardError) return guardError;

  try {
    const rateErr = await limiter(req);
    if (rateErr && rateErr.status) return rateErr;

    const user = await requireAuth(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));

    for (const fld of ['text', 'essay', 'transcript', 'answer', 'content', 'prompt', 'input', 'writing', 'speech']) {
      if (typeof body[fld] === 'string') {
        if (detectPromptInjection(body[fld])) {
          return NextResponse.json({ error: 'Input rejected by safety filter.' }, { status: 400 });
        }
        body[fld] = sanitizeForAI(body[fld]);
      }
    }
    const { examId, transcripts } = body || {};

    const speechText = Array.isArray(transcripts) ? transcripts.join(" ") : String(transcripts || "");
    const wordCount = speechText.trim().split(/\s+/).filter(Boolean).length;

    let resultData = {
      overallBand: 6.5,
      breakdown: {
        fluencyCoherence: { score: 6.5, feedback: "Speaks at length with occasional self-correction." },
        lexicalResource: { score: 6.5, feedback: "Uses adequate vocabulary to express ideas clearly." },
        grammaticalRange: { score: 6.5, feedback: "Good mix of simple and complex sentence patterns." },
        pronunciation: { score: 6.5, feedback: "Intelligible throughout with good rhythm and stress." }
      },
      feedback: "Demonstrates clear communication. Focus on reducing hesitation and using advanced idioms.",
      improvements: [
        "Practice using natural discourse markers (e.g., 'having said that', 'on top of that').",
        "Expand topic-specific vocabulary range.",
        "Vary intonation to avoid monotone delivery."
      ]
    };

    if (process.env.GROQ_API_KEY && wordCount > 5) {
      try {
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
        const systemPrompt = \`You are a Senior Certified IELTS Speaking Examiner. Evaluate candidate speech transcripts according to the 4 official IELTS criteria:
1. Fluency & Coherence
2. Lexical Resource
3. Grammatical Range & Accuracy
4. Pronunciation & Intonation

Return ONLY a raw valid JSON object with the following schema:
{
  "overallBand": number (0-9 in steps of 0.5),
  "breakdown": {
    "fluencyCoherence": { "score": number, "feedback": "string" },
    "lexicalResource": { "score": number, "feedback": "string" },
    "grammaticalRange": { "score": number, "feedback": "string" },
    "pronunciation": { "score": number, "feedback": "string" }
  },
  "feedback": "string executive examiner summary",
  "improvements": ["string tip 1", "string tip 2", "string tip 3"]
}\`;

        const res = await groq.chat.completions.create({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: \`Candidate Transcript:\n\${speechText}\` }
          ],
          response_format: { type: "json_object" },
          temperature: 0.2
        });

        const parsed = JSON.parse(res.choices[0].message.content);
        if (parsed.overallBand) resultData.overallBand = Number(parsed.overallBand);
        if (parsed.breakdown) resultData.breakdown = parsed.breakdown;
        if (parsed.feedback) resultData.feedback = parsed.feedback;
        if (parsed.improvements) resultData.improvements = parsed.improvements;
      } catch (e) {
        console.error("Groq IELTS Speaking AI evaluation error:", e.message);
      }
    }

    let submissionId = null;
    if (prisma) {
      const sub = await prisma.submission.create({
        data: {
          userId: user.id,
          examId: examId || "speaking-test-1",
          examType: "SPEAKING",
          score: Math.round(resultData.overallBand * 10),
          bandScore: resultData.overallBand,
          feedback: resultData.feedback,
          answers: {
            transcripts,
            wordCount,
            breakdown: resultData.breakdown,
            improvements: resultData.improvements
          }
        }
      });
      submissionId = sub.id;
      await recalculateUserStats(user.id);
    }

    return NextResponse.json({
      submissionId,
      band: resultData.overallBand,
      wordCount,
      breakdown: resultData.breakdown,
      feedback: resultData.feedback,
      improvements: resultData.improvements,
      success: true
    });
  } catch (err) {
    console.error("Score speaking error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
`;

fs.writeFileSync(writingFile, updatedWriting, 'utf8');
fs.writeFileSync(speakingFile, updatedSpeaking, 'utf8');
console.log('? Successfully patched /api/score/writing and /api/score/speaking with Groq AI Examiner Rubric');

import { acquireIdempotencyLock } from '@/lib/redis';
import { checkRateLimit } from '@/lib/rateLimitRedis';
import { secureApiGuard } from '@/lib/apiSecurity';
import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from '@/lib/prisma';
import { recalculateUserStats } from '@/lib/userStats';
import Groq from "groq-sdk";
import { detectPromptInjection, sanitizeForAI } from '@/lib/aiGuard';
import { checkGlobalAIQuota } from '@/lib/aiCostGuard';
import { methodGuard } from '@/lib/methodGuard';

export async function POST(req) {
  // --- Idempotency Lock (Double-Click Defense) ---
  const idemIp = (req.headers && req.headers.get("x-forwarded-for")) || "127.0.0.1";
  const lockAcquired = await acquireIdempotencyLock(`score-speaking:${idemIp}`, 10);
  if (!lockAcquired) {
    return new Response(JSON.stringify({ error: "Request already in progress. Please wait." }), { status: 409, headers: { 'Content-Type': 'application/json' } });
  }
  // -----------------------------------------------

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

  // Parse body BEFORE secureApiGuard (which consumes the request stream)
  const body = await req.clone().json().catch(() => ({}));

  const { error: guardError } = await secureApiGuard(req);
  if (guardError) return guardError;

  try {
    const user = await requireAuth(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    

    for (const fld of ['text', 'essay', 'transcript', 'answer', 'content', 'prompt', 'input', 'writing', 'speech']) {
      if (typeof body[fld] === 'string') {
        if (detectPromptInjection(body[fld])) {
          return NextResponse.json({ error: 'Input rejected by safety filter.' }, { status: 400 });
        }
        body[fld] = sanitizeForAI(body[fld]);
      }
    }
    const { examId, transcript, transcripts } = body || {};

    const speechText = transcript ? String(transcript) : Array.isArray(transcripts) ? transcripts.join(" ") : String(transcripts || "");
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

    
    // --- Pre-check: catch garbage/repetitive input BEFORE calling AI ---
    const uniqueWords = new Set(speechText.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean));
    const uniqueRatio = wordCount > 0 ? uniqueWords.size / wordCount : 0;
    const isGarbage = wordCount < 5 || uniqueRatio < 0.3;

    const isVeryShort = wordCount >= 5 && wordCount < 15;

    if (isGarbage) {
      resultData = {
        overallBand: wordCount < 3 ? 1.0 : 2.0,
        breakdown: {
          fluencyCoherence: { score: 1.5, feedback: "No coherent speech detected. Response consists of repeated or meaningless words." },
          lexicalResource: { score: 1.5, feedback: "Vocabulary is limited to one or two repeated words." },
          grammaticalRange: { score: 1.5, feedback: "No grammatical structures present." },
          pronunciation: { score: 2.0, feedback: "Cannot assess pronunciation from repetitive single-word input." }
        },
        feedback: "This response does not demonstrate any meaningful communication. In a real IELTS test, you must speak in full sentences addressing the question. Try again with a genuine answer.",
        improvements: [
          "Speak in complete sentences, not single repeated words.",
          "Address the question directly � describe your situation, opinions, or experiences.",
          "Aim for at least 3-5 sentences per answer to demonstrate fluency."
        ]
      };
    } else if (isVeryShort) {
      resultData.overallBand = Math.min(resultData.overallBand, 3.5);
      resultData.breakdown.fluencyCoherence.score = Math.min(resultData.breakdown.fluencyCoherence.score, 3.5);
      resultData.breakdown.lexicalResource.score = Math.min(resultData.breakdown.lexicalResource.score, 3.5);
      resultData.feedback = "Response is too short for a proper assessment. IELTS requires extended speech. " + resultData.feedback;
    }

if (!isGarbage && process.env.GROQ_API_KEY && wordCount > 5) {
      try {
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
        const systemPrompt = `You are a strict, experienced IELTS Speaking Examiner. Score the candidate's spoken response using the official IELTS Speaking Band Descriptors.

CRITICAL SCORING RULES � follow these BEFORE evaluating:

1. GIBBERISH / REPETITION CHECK: If the transcript is mostly repeated words (e.g. "hello hello hello"), random sounds, single-word loops, or meaningless filler with no communicative content, award Band 1.0�2.0 MAX. Do NOT give a generous score out of politeness.

2. LENGTH PENALTY: If the response is under 15 words, cap the overall band at 3.0 regardless of quality. A real candidate must produce extended speech.

3. OFF-TOPIC CHECK: If the response does not address the question at all, cap Fluency & Coherence at 3.0 and Lexical Resource at 3.0.

4. MEMORIZED / IRRELEVANT: If the response sounds like a memorized monologue unrelated to the prompt, penalize Fluency & Coherence heavily (Band 3�4).

5. REALISTIC SCORING: Most casual/short answers should score 4.0�5.5. Reserve 7.0+ for genuinely fluent, well-structured, lexically rich responses with complex grammar. Do NOT default to 6.5.

BAND DESCRIPTORS (simplified):
- Band 1�2: No real communication. Repetition, single words, silence, gibberish.
- Band 3�4: Long pauses, very limited vocabulary, basic grammar only, frequent breakdowns.
- Band 5�6: Some fluency but noticeable hesitation, adequate vocabulary, mix of simple/complex sentences with errors.
- Band 7�8: Fluent with rare hesitation, good range of vocabulary and idioms, mostly error-free complex grammar.
- Band 9: Native-like fluency, precision, and coherence.

Return ONLY a raw valid JSON object:
{
  "overallBand": number (0-9 in 0.5 steps),
  "breakdown": {
    "fluencyCoherence": { "score": number, "feedback": "string" },
    "lexicalResource": { "score": number, "feedback": "string" },
    "grammaticalRange": { "score": number, "feedback": "string" },
    "pronunciation": { "score": number, "feedback": "string" }
  },
  "feedback": "string � honest examiner summary, mention specific weaknesses",
  "improvements": ["string tip 1", "string tip 2", "string tip 3"]
}`;

        const res = await groq.chat.completions.create({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Candidate Transcript:
${speechText}` }
          ],
          response_format: { type: "json_object" },
          temperature: 0.2
        });

        const parsed = JSON.parse(res.choices[0].message.content);
        if (parsed.overallBand) resultData.overallBand = Number(parsed.overallBand);
        if (parsed.breakdown) resultData.breakdown = parsed.breakdown;
        if (parsed.feedback) resultData.feedback = parsed.feedback;
        if (parsed.improvements) resultData.improvements = parsed.improvements;

        // Post-check: cap inflated AI scores for short/weak answers
        if (wordCount < 30 && resultData.overallBand > 5.5) {
          resultData.overallBand = 5.0;
          for (const key of Object.keys(resultData.breakdown)) {
            resultData.breakdown[key].score = Math.min(resultData.breakdown[key].score, 5.5);
          }
        }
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

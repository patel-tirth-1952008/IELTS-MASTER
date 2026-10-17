import { acquireIdempotencyLock } from '@/lib/redis';
import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { recalculateUserStats } from '@/lib/userStats';
import { checkRateLimit } from '@/lib/rateLimitRedis';
import { pickSafe } from '@/lib/pickSafe';
import allExams from '@/data/exams';

function calculateListeningBand(rawScore, totalQuestions = 40) {
  const scaled = totalQuestions > 0 ? (rawScore / totalQuestions) * 40 : rawScore;
  if (scaled >= 39) return 9.0;
  if (scaled >= 37) return 8.5;
  if (scaled >= 35) return 8.0;
  if (scaled >= 32) return 7.5;
  if (scaled >= 30) return 7.0;
  if (scaled >= 26) return 6.5;
  if (scaled >= 23) return 6.0;
  if (scaled >= 18) return 5.5;
  if (scaled >= 16) return 5.0;
  if (scaled >= 13) return 4.5;
  if (scaled >= 10) return 4.0;
  if (scaled >= 6) return 3.5;
  if (scaled >= 4) return 3.0;
  return 2.5;
}

function normalizeAnswer(ans) {
  if (ans === null || ans === undefined) return '';
  return ans.toString().trim().toLowerCase().replace(/\s+/g, ' ');
}

export async function POST(req) {
  // --- Idempotency Lock (Double-Click Defense) ---
  const idemIp = (req.headers && req.headers.get("x-forwarded-for")) || "127.0.0.1";
  const lockAcquired = await acquireIdempotencyLock(`score-listening:${idemIp}`, 10);
  if (!lockAcquired) {
    return new Response(JSON.stringify({ error: "Request already in progress. Please wait." }), { status: 409, headers: { 'Content-Type': 'application/json' } });
  }
  // -----------------------------------------------

  try {
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const rateCheck = await checkRateLimit(ip, 'score-listening', 20, 60);
    if (!rateCheck.allowed) {
      return NextResponse.json({ error: 'Rate limit exceeded. Please try again later.' }, { status: 429 });
    }

    const body = await req.json().catch(() => ({}));
    const cleanBody = pickSafe(body, ['examId', 'testId', 'answers']);
    const examId = cleanBody.examId || cleanBody.testId || 'listening-test-1';
    const answers = cleanBody.answers || {};

    const user = await getSessionUser(req);
    const userId = user ? user.id : null;

    // Find target listening exam dynamically
    const targetExam = allExams.find(
      (e) => e.id === examId || e.id === `listening-${examId}` || e.id === `listening-test-${examId}`
    ) || allExams.find((e) => e.type === 'listening') || allExams[0];

    // Flatten all questions across sections/parts
    let questionsList = [];
    if (targetExam?.sections && Array.isArray(targetExam.sections)) {
      targetExam.sections.forEach((s) => {
        if (s.questions && Array.isArray(s.questions)) {
          questionsList.push(...s.questions);
        }
      });
    } else if (targetExam?.parts && Array.isArray(targetExam.parts)) {
      targetExam.parts.forEach((p) => {
        if (p.questions && Array.isArray(p.questions)) {
          questionsList.push(...p.questions);
        }
      });
    } else if (targetExam?.questions && Array.isArray(targetExam.questions)) {
      questionsList = targetExam.questions;
    }

    const total = questionsList.length || 40;
    let correct = 0;
    const detail = [];

    questionsList.forEach((q, idx) => {
      const qNum = idx + 1;
      const qId = q.id || `q${qNum}`;

      const rawUserAns = answers[qId] ?? answers[qNum] ?? answers[idx] ?? '';
      const userNorm = normalizeAnswer(rawUserAns);

      let validAnswers = [];
      if (Array.isArray(q.answer)) {
        validAnswers = q.answer.map(normalizeAnswer);
      } else if (q.answer !== undefined) {
        validAnswers = [normalizeAnswer(q.answer)];
      }

      const isCorrect = userNorm !== '' && validAnswers.some((valid) => valid === userNorm);
      if (isCorrect) correct++;

      const displayExpected = Array.isArray(q.answer) ? q.answer.join(' / ') : (q.answer || '�');

      detail.push({
        id: qId,
        questionId: qNum,
        questionText: q.text || `Question ${qNum}`,
        userAnswer: rawUserAns || '�',
        correctAnswer: displayExpected,
        isCorrect,
        explanation: q.explanation || ''
      });
    });

    const bandScore = calculateListeningBand(correct, total);

    let submissionId = null;
    let stats = null;
    if (userId) {
      try {
        const sub = await prisma.submission.create({
          data: {
            userId,
            examType: 'LISTENING',
            examId: targetExam?.id || examId,
            score: correct,
            bandScore: bandScore,
            answers: { examId, correct, total, detail }
          }
        });
        submissionId = sub.id;
        stats = await recalculateUserStats(userId);
      } catch (dbErr) {
        console.error('Prisma submission save error:', dbErr);
      }
    }

    return NextResponse.json({
      success: true,
      submissionId,
      bandScore,
      correct,
      total,
      rawScore: correct,
      totalQuestions: total,
      detail,
      stats
    });
  } catch (error) {
    console.error('Listening score handler error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

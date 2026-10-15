import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { checkRateLimit } from '@/lib/rateLimitRedis';
import { pickSafe } from '@/lib/pickSafe';

function calculateListeningBand(rawScore) {
  if (rawScore >= 39) return 9.0;
  if (rawScore >= 37) return 8.5;
  if (rawScore >= 35) return 8.0;
  if (rawScore >= 32) return 7.5;
  if (rawScore >= 30) return 7.0;
  if (rawScore >= 26) return 6.5;
  if (rawScore >= 23) return 6.0;
  if (rawScore >= 18) return 5.5;
  if (rawScore >= 16) return 5.0;
  if (rawScore >= 13) return 4.5;
  if (rawScore >= 10) return 4.0;
  if (rawScore >= 6) return 3.5;
  if (rawScore >= 4) return 3.0;
  return 2.5;
}

const LISTENING_ANSWER_KEYS = {
  'listening-1': {
    1: { answer: 'Central', explanation: 'The customer confirmed Central Station location.' },
    2: { answer: '0412 345 678', explanation: 'The phone number provided by the caller.' },
    3: { answer: 'North', explanation: 'Located in the North District.' },
    4: { answer: '150', explanation: 'The deposit amount is $150.' },
    5: { answer: 'Insurance', explanation: 'Optional coverage discussed.' },
    6: { answer: 'B', explanation: 'Option B was selected by the speaker.' },
    7: { answer: 'A', explanation: 'Option A covers safety equipment.' },
    8: { answer: 'C', explanation: 'Option C is available on weekends.' },
    9: { answer: 'Passport', explanation: 'ID document required.' },
    10: { answer: '10:00 AM', explanation: 'Opening time confirmed.' }
  }
};

export async function POST(req) {
  try {
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const rateCheck = await checkRateLimit(ip, 'score-listening', 20, 60);
    if (!rateCheck.allowed) {
      return NextResponse.json({ error: 'Rate limit exceeded. Please try again later.' }, { status: 429 });
    }

    const body = await req.json().catch(() => ({}));
    const cleanBody = pickSafe(body, ['testId', 'answers']);
    const { testId = 'listening-1', answers = {} } = cleanBody;

    const user = await getSessionUser(req);
    const userId = user ? user.id : null;

    const key = LISTENING_ANSWER_KEYS[testId] || LISTENING_ANSWER_KEYS['listening-1'];
    const questionKeys = Object.keys(key);
    const total = questionKeys.length;
    let correct = 0;
    const detail = [];

    questionKeys.forEach((qId) => {
      const qNum = Number(qId);
      const expectedInfo = key[qNum];
      const userAns = (answers[qNum] || answers[qId] || '').toString().trim();
      const expectedAns = expectedInfo.answer.toString().trim();

      const isCorrect = userAns.toLowerCase() === expectedAns.toLowerCase();
      if (isCorrect) correct++;

      detail.push({
        questionId: qNum,
        userAnswer: userAns || '�',
        correctAnswer: expectedAns,
        isCorrect,
        explanation: expectedInfo.explanation || ''
      });
    });

    const bandScore = calculateListeningBand(correct);

    let submissionId = null;
    if (userId) {
      try {
        const sub = await prisma.submission.create({
          data: {
            userId,
            testType: 'LISTENING',
            score: bandScore,
            details: { testId, correct, total, detail }
          }
        });
        submissionId = sub.id;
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
      detail
    });
  } catch (error) {
    console.error('Listening score handler error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

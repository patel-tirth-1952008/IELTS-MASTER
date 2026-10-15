import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { checkRateLimit } from '@/lib/rateLimitRedis';
import { pickSafe } from '@/lib/pickSafe';

function calculateReadingBand(rawScore) {
  if (rawScore >= 39) return 9.0;
  if (rawScore >= 37) return 8.5;
  if (rawScore >= 35) return 8.0;
  if (rawScore >= 33) return 7.5;
  if (rawScore >= 30) return 7.0;
  if (rawScore >= 27) return 6.5;
  if (rawScore >= 23) return 6.0;
  if (rawScore >= 19) return 5.5;
  if (rawScore >= 15) return 5.0;
  if (rawScore >= 13) return 4.5;
  if (rawScore >= 10) return 4.0;
  if (rawScore >= 6) return 3.5;
  if (rawScore >= 4) return 3.0;
  return 2.5;
}

const READING_ANSWER_KEYS = {
  'reading-1': {
    1: { answer: 'TRUE', explanation: 'Paragraph 1 explicitly confirms this statement.' },
    2: { answer: 'FALSE', explanation: 'Paragraph 2 states the opposite effect.' },
    3: { answer: 'NOT GIVEN', explanation: 'The passage mentions the study but not this statistic.' },
    4: { answer: 'B', explanation: 'Paragraph 3 highlights option B as the primary cause.' },
    5: { answer: 'C', explanation: 'Option C is supported in the second section.' },
    6: { answer: 'Solar Energy', explanation: 'Paragraph 4 states Solar Energy replaced coal.' },
    7: { answer: 'Efficiency', explanation: 'Paragraph 5 emphasizes efficiency improvements.' },
    8: { answer: 'TRUE', explanation: 'Confirmed in Paragraph 6.' },
    9: { answer: 'FALSE', explanation: 'Contradicted in final paragraph.' },
    10: { answer: 'A', explanation: 'Summary paragraph conclusion.' }
  }
};

export async function POST(req) {
  try {
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const rateCheck = await checkRateLimit(ip, 'score-reading', 20, 60);
    if (!rateCheck.allowed) {
      return NextResponse.json({ error: 'Rate limit exceeded. Please try again later.' }, { status: 429 });
    }

    const body = await req.json().catch(() => ({}));
    const cleanBody = pickSafe(body, ['testId', 'answers']);
    const { testId = 'reading-1', answers = {} } = cleanBody;

    const user = await getSessionUser(req);
    const userId = user ? user.id : null;

    const key = READING_ANSWER_KEYS[testId] || READING_ANSWER_KEYS['reading-1'];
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

    const bandScore = calculateReadingBand(correct);

    let submissionId = null;
    if (userId) {
      try {
        const sub = await prisma.submission.create({
          data: {
            userId,
            testType: 'READING',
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
    console.error('Reading score handler error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

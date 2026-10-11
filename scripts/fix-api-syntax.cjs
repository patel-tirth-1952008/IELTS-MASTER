const fs = require('fs');
const path = require('path');

function write(p, c) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, c, 'utf8');
  console.log('✅ Cleanly wrote', p);
}

console.log('\n🛠️ Fixing API route syntax and standardizing rate limiting...\n');

// 1. Clean /api/auth/login/route.js
const loginCode = `import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { signToken } from '@/lib/jwt';
import { checkRateLimit } from '@/lib/rateLimitRedis';
import { AUTH_GENERIC_ERROR, responseJitter } from '@/lib/antiEnum';
import { methodGuard } from '@/lib/methodGuard';
import { checkAccountLock, recordFailedLogin, clearAccountLock } from '@/lib/accountLock';

export async function POST(req) {
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;

  await responseJitter();

  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const rateCheck = await checkRateLimit(ip, "login", 5, 60);
  if (!rateCheck.allowed) {
    return NextResponse.json({ error: "Too many login attempts. Please try again in a minute." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const { email, password } = body || {};

    if (!email || !password) {
      return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 });
    }

    const lockStatus = await checkAccountLock(email);
    if (lockStatus.isLocked) {
      return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!user || !user.passwordHash) {
      await recordFailedLogin(email);
      return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 });
    }

    const passwordValid = await bcrypt.compare(password, user.passwordHash);
    if (!passwordValid) {
      await recordFailedLogin(email);
      return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 });
    }

    await clearAccountLock(email);

    const token = await signToken({
      userId: user.id,
      email: user.email,
      role: user.role || 'USER',
      tokenVersion: user.tokenVersion || 0,
    });

    const response = NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role || 'USER',
      },
    });

    response.cookies.set('ielts_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (err) {
    console.error('Login error:', err);
    return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 });
  }
}
`;

write('src/app/api/auth/login/route.js', loginCode);

// 2. Clean /api/grammar-check/route.js
const grammarCode = `import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { detectPromptInjection, sanitizeForAI } from '@/lib/aiGuard';
import { checkAIQuota, checkGlobalAIQuota } from '@/lib/aiCostGuard';
import { methodGuard } from '@/lib/methodGuard';
import { checkRateLimit } from '@/lib/rateLimitRedis';

export async function POST(req) {
  /* BATCH11_AI_GUARDS */
  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;

  const globalQ = await checkGlobalAIQuota(1000);
  if (!globalQ.allowed) {
    return NextResponse.json({ error: 'AI service busy. Try again later.' }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const rateCheck = await checkRateLimit(ip, "grammar-check", 10, 60);
  if (!rateCheck.allowed) {
    return NextResponse.json({ error: 'Rate limit exceeded. Please try again later.' }, { status: 429 });
  }

  const user = await getSessionUser(req);
  if (user?.id) {
    const q = await checkAIQuota(user.id, 50);
    if (!q.allowed) {
      return NextResponse.json({ error: q.reason || 'AI daily quota exceeded' }, { status: 429 });
    }
  }

  try {
    const body = await req.json();
    let text = body?.text || '';

    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'Text is required for grammar check.' }, { status: 400 });
    }

    if (detectPromptInjection(text)) {
      return NextResponse.json({ error: 'Input rejected by safety filter.' }, { status: 400 });
    }

    text = sanitizeForAI(text);

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'AI service configuration missing.' }, { status: 500 });
    }

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'You are an expert IELTS grammar assistant. Analyze the user text for grammar, vocabulary, sentence structure, and cohesion. Return JSON with fields: corrections (array), score (number), suggestions (array).',
          },
          {
            role: 'user',
            content: text,
          },
        ],
        temperature: 0.3,
      }),
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text();
      console.error('Groq API error:', errText);
      return NextResponse.json({ error: 'Grammar check service temporarily unavailable.' }, { status: 502 });
    }

    const data = await groqRes.json();
    const resultText = data?.choices?.[0]?.message?.content || '{}';

    return NextResponse.json({ result: resultText, raw: data });
  } catch (err) {
    console.error('Grammar check error:', err);
    return NextResponse.json({ error: 'Grammar check failed. Please try again.' }, { status: 500 });
  }
}
`;

write('src/app/api/grammar-check/route.js', grammarCode);

console.log('\n🧹 Clearing .next build cache...\n');
fs.rmSync('.next', { recursive: true, force: true });
console.log('✅ Cache cleared successfully!');


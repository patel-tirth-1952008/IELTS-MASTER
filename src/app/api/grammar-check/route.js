import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { detectPromptInjection, sanitizeForAI } from '@/lib/aiGuard';
import { checkAIQuota, checkGlobalAIQuota } from '@/lib/aiCostGuard';
import { methodGuard } from '@/lib/methodGuard';
import { checkRateLimit } from '@/lib/rateLimitRedis';

export async function POST(req) {
  const bodyCheck = await req.clone().json().catch(() => ({}));
  if (bodyCheck.text && bodyCheck.text.length > 5000) {
    return new Response(JSON.stringify({ error: 'Text exceeds maximum length of 5000 characters.' }), { status: 400 });
  }

  const methodBlock = methodGuard(req, ['POST']);
  if (methodBlock) return methodBlock;

  const globalQ = await checkGlobalAIQuota(1000);
  if (!globalQ.allowed) {
    return NextResponse.json({ error: 'AI service busy. Try again later.' }, { status: 503 });
  }

  const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
  const rateCheck = await checkRateLimit(ip, 'grammar-check', 10, 60);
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
        'Authorization': 'Bearer ' + apiKey,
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
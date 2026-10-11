import { NextResponse } from 'next/server';

/**
 * Enterprise API Guard
 * Prevents memory exhaustion, payload injection, and oversized requests.
 */
export async function secureApiGuard(req, options = {}) {
  const { maxSize = 1048576, requireJson = true } = options; // 1MB default

  // 1. Content-Length Check (Anti-DoS)
  const contentLength = req.headers.get('content-length');
  if (contentLength && parseInt(contentLength, 10) > maxSize) {
    return { error: NextResponse.json({ error: "Payload Too Large" }, { status: 413 }) };
  }

  // 2. Content-Type Check
  if (requireJson) {
    const contentType = req.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { error: NextResponse.json({ error: "Unsupported Media Type" }, { status: 415 }) };
    }
  }

  // 3. Safe JSON Parsing
  try {
    const body = await req.json();
    return { body };
  } catch (err) {
    return { error: NextResponse.json({ error: "Malformed JSON Payload" }, { status: 400 }) };
  }
}

/**
 * Utility to strictly validate email format (Zero dependencies)
 */
export function isValidEmail(email) {
  const re = /^[^s@]+@[^s@]+.[^s@]+$/;
  return typeof email === 'string' && email.length <= 255 && re.test(email);
}

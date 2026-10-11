import { NextResponse } from 'next/server';

/**
 * HTTP Method Allowlist
 * Block TRACE, OPTIONS, HEAD on sensitive routes to prevent fuzzing.
 */
export function methodGuard(req, allowedMethods = ['POST']) {
  if (!allowedMethods.includes(req.method)) {
    return NextResponse.json(
      { error: 'Method Not Allowed' },
      { status: 405, headers: { 'Allow': allowedMethods.join(', ') } }
    );
  }
  return null;
}

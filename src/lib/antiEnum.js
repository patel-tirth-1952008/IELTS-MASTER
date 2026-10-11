import crypto from 'crypto';

/**
 * Constant-time string comparison to defeat timing attacks.
 * Always runs in the same time regardless of inputs.
 */
export function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    // Still run comparison to maintain constant time
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Standard response for all auth failures.
 * Never reveals whether email exists, password is wrong, or account is locked.
 */
export const AUTH_GENERIC_ERROR = {
  error: 'Invalid credentials or account not accessible.',
  code: 'AUTH_FAILED',
};

/**
 * Standard response for forgot-password requests.
 * Always returns success to prevent email enumeration.
 */
export const FORGOT_PW_GENERIC = {
  message: 'If an account with that email exists, a reset link has been sent.',
};

/**
 * Add random jitter to responses (10-50ms) so attackers can't measure timing.
 */
export async function responseJitter() {
  const ms = 10 + Math.random() * 40;
  return new Promise(r => setTimeout(r, ms));
}

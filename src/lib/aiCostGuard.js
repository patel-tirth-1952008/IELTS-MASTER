import { Redis } from './redis';

/**
 * Per-user AI usage quota to prevent cost exhaustion attacks.
 * Default: 50 AI calls per user per day.
 */
export async function checkAIQuota(userId, dailyLimit = 50) {
  if (!userId) return { allowed: false, reason: 'Authentication required' };
  
  const today = new Date().toISOString().slice(0, 10);
  const key = `aiquota:${userId}:${today}`;
  
  const count = await Redis.incr(key);
  if (count === null) {
    // Redis down → fail open with warning
    console.warn('[AI Quota] Redis unavailable, allowing request');
    return { allowed: true, remaining: dailyLimit };
  }
  
  if (count === 1) await Redis.expire(key, 86400); // 24 hours
  
  if (count > dailyLimit) {
    return { 
      allowed: false, 
      reason: `Daily AI quota of ${dailyLimit} requests exceeded. Reset at midnight UTC.` 
    };
  }
  
  return { allowed: true, remaining: dailyLimit - count };
}

/**
 * Global AI quota — protects against total AI service abuse
 * even if a hacker creates 1000 accounts.
 */
export async function checkGlobalAIQuota(hourlyLimit = 1000) {
  const hour = new Date().toISOString().slice(0, 13);
  const key = `globalai:${hour}`;
  
  const count = await Redis.incr(key);
  if (count === null) return { allowed: true };
  if (count === 1) await Redis.expire(key, 3600);
  
  return { allowed: count <= hourlyLimit };
}

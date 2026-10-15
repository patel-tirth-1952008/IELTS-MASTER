const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '../src/lib/userStats.js');

const updated = `import { prisma } from '@/lib/prisma';
import { Redis } from '@/lib/redis';

export async function recalculateUserStats(userId) {
  if (!userId) return null;
  
  const subs = await prisma.submission.findMany({
    where: { userId },
    select: { examType: true, bandScore: true }
  });

  const totalTests = subs.length;
  let rSum = 0, rCount = 0;
  let lSum = 0, lCount = 0;
  let wSum = 0, wCount = 0;
  let sSum = 0, sCount = 0;

  subs.forEach(s => {
    if (s.bandScore == null) return;
    const type = (s.examType || '').toUpperCase();
    if (type === 'READING') { rSum += s.bandScore; rCount++; }
    if (type === 'LISTENING') { lSum += s.bandScore; lCount++; }
    if (type === 'WRITING') { wSum += s.bandScore; wCount++; }
    if (type === 'SPEAKING') { sSum += s.bandScore; sCount++; }
  });

  const readingAvg = rCount ? (rSum / rCount) : 0;
  const listeningAvg = lCount ? (lSum / lCount) : 0;
  const writingAvg = wCount ? (wSum / wCount) : 0;
  const speakingAvg = sCount ? (sSum / sCount) : 0;

  let avgSum = 0, avgCount = 0;
  if (rCount) { avgSum += readingAvg; avgCount++; }
  if (lCount) { avgSum += listeningAvg; avgCount++; }
  if (wCount) { avgSum += writingAvg; avgCount++; }
  if (sCount) { avgSum += speakingAvg; avgCount++; }
  const averageBand = avgCount ? (avgSum / avgCount) : 0;

  const stats = await prisma.userStats.upsert({
    where: { userId },
    update: { totalTests, readingAvg, listeningAvg, writingAvg, speakingAvg, averageBand },
    create: { userId, totalTests, readingAvg, listeningAvg, writingAvg, speakingAvg, averageBand }
  });

  // Clear Redis Cache so next GET /api/stats returns instant fresh numbers
  try {
    await Redis.del(\`user:stats:\${userId}\`);
  } catch (err) {
    console.error('[userStats] Cache clear error:', err.message);
  }

  return stats;
}
`;

fs.writeFileSync(file, updated, 'utf8');
console.log('? Updated src/lib/userStats.js with instant cache invalidation');

import { prisma } from "@/lib/prisma";

const DAY = 24 * 60 * 60 * 1000;
let lastRun = 0;

// Keeps the retention promises made on /privacy. Runs at most once a day,
// in the background of a normal sign-in, so it needs no cron job.
export function runMaintenance() {
  if (Date.now() - lastRun < DAY) return;
  lastRun = Date.now();
  const before = (days) => ({ lt: new Date(Date.now() - days * DAY) });
  Promise.all([
    prisma.loginAttempt.deleteMany({ where: { createdAt: before(90) } }),
    prisma.emailVerification.deleteMany({ where: { createdAt: before(7) } }),
    prisma.passwordReset.deleteMany({ where: { createdAt: before(7) } }),
    prisma.authChallenge.deleteMany({ where: { createdAt: before(7) } }),
    prisma.contactMessage.deleteMany({ where: { createdAt: before(365) } }),
    prisma.user.deleteMany({ where: { deletedAt: before(30) } }),
  ]).catch((err) => console.error("[maintenance]", err?.message));
}

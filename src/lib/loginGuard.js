import { prisma } from "@/lib/prisma";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 10;

export const LOCKED = "Too many failed sign-ins for this email. Try again in 15 minutes, or reset your password.";

/**
 * Opens one password attempt for an address. It is stored as a failure BEFORE
 * the password is checked, so parallel guesses cannot slip past the limit.
 * Counted for any address, with or without an account, so it reveals nothing.
 * Returns null when the address is locked.
 */
export async function beginAttempt(email, ip, reason) {
  const row = await prisma.loginAttempt.create({
    data: { email: email.slice(0, 254), ip, success: false, reason },
    select: { id: true },
  });
  const failures = await prisma.loginAttempt.count({
    where: { email, success: false, createdAt: { gt: new Date(Date.now() - WINDOW_MS) } },
  });
  if (failures > MAX_FAILURES) {
    await prisma.loginAttempt.deleteMany({ where: { id: row.id } }); // a lock must not extend itself
    return null;
  }
  return {
    succeed: (userId) => prisma.loginAttempt.update({ where: { id: row.id }, data: { success: true, userId } }),
  };
}

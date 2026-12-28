import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rateLimit";
import { generateCode, hashToken, safeEqual } from "@/lib/security";

// One-time email codes. Three tables share the same rules: codes are stored
// hashed, expire, can be used once, and allow five guesses in total.
const MAX_ATTEMPTS = 5; // per code
const MAX_DAILY_ATTEMPTS = 20; // per account, over all codes of one kind
const KINDS = {
  verify: { model: "emailVerification", hash: "codeHash", ttlMin: 15 },
  reset: { model: "passwordReset", hash: "tokenHash", ttlMin: 20 },
  twoFactor: { model: "authChallenge", hash: "codeHash", ttlMin: 10 },
};

/** Returns null when this account already had five codes of this kind in an hour. */
export async function createCode(kind, userId, extra = {}) {
  const k = KINDS[kind];
  const { limited } = await rateLimit({ key: `code:${kind}:${userId}`, limit: 5, windowMs: 60 * 60_000 });
  if (limited) return null;
  const code = generateCode();
  const [, record] = await prisma.$transaction([
    prisma[k.model].updateMany({ where: { userId, consumedAt: null }, data: { consumedAt: new Date() } }),
    prisma[k.model].create({
      data: {
        userId,
        [k.hash]: hashToken(code),
        expiresAt: new Date(Date.now() + k.ttlMin * 60_000),
        ...extra,
      },
    }),
  ]);
  return { code, id: record.id };
}

/** Atomically spends one attempt, then checks and consumes the code. */
export async function consumeCode(kind, where, code) {
  const k = KINDS[kind];
  const table = prisma[k.model];
  const live = { consumedAt: null, expiresAt: { gt: new Date() } };
  const record = await table.findFirst({ where: { ...where, ...live }, orderBy: { createdAt: "desc" } });
  if (!record) return { ok: false, reason: "expired" };

  // A fresh code must not buy unlimited fresh guesses.
  const day = await table.aggregate({
    where: { userId: record.userId, createdAt: { gt: new Date(Date.now() - 24 * 60 * 60_000) } },
    _sum: { attempts: true },
  });
  if ((day._sum.attempts ?? 0) >= MAX_DAILY_ATTEMPTS) return { ok: false, reason: "locked" };

  // The database counts the attempt, so parallel guesses cannot exceed the cap.
  const spent = await table.updateMany({
    where: { id: record.id, ...live, attempts: { lt: MAX_ATTEMPTS } },
    data: { attempts: { increment: 1 } },
  });
  if (spent.count !== 1) return { ok: false, reason: "locked" };
  if (!safeEqual(hashToken(code), record[k.hash])) return { ok: false, reason: "wrong" };

  const used = await table.updateMany({ where: { id: record.id, consumedAt: null }, data: { consumedAt: new Date() } });
  if (used.count !== 1) return { ok: false, reason: "expired" };
  return { ok: true, record };
}

export const CODE_ERRORS = {
  expired: "That code is invalid or has expired. Please request a new one.",
  wrong: "That code is not right. Check the latest email and try again.",
  locked: "Too many incorrect codes. Please request a new one, or try again tomorrow.",
};

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { signToken, verifyToken } from "@/lib/jwt";

export const TOKEN_COOKIE = "ielts_token";
const TOKEN_DAYS = 7;
// Compared against when an account does not exist, so timing tells nothing.
const DUMMY_HASH = "$2a$12$CwTycUXWue0Thq9StjUM0uJ8Jk9Q1bqj7o6m0m1kXqYQ0Tn1u8n9e";

export const hashPassword = (plain) => bcrypt.hash(plain, 12);

export async function verifyPassword(plain, hash) {
  try {
    const ok = await bcrypt.compare(String(plain ?? ""), hash || DUMMY_HASH);
    return Boolean(hash) && ok;
  } catch {
    return false;
  }
}

const cookieOptions = (maxAge) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge,
});

export async function clearAuthCookie() {
  (await cookies()).set(TOKEN_COOKIE, "", cookieOptions(0));
}

async function readSession() {
  const decoded = verifyToken((await cookies()).get(TOKEN_COOKIE)?.value ?? null);
  if (!decoded?.userId) return null;
  return { userId: decoded.userId, tokenVersion: decoded.tokenVersion ?? 0 };
}

/** Cookie + database: revoked, deleted and logged-out-everywhere sessions fail. */
export async function getSessionUser() {
  const session = await readSession();
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true, email: true, name: true, role: true, avatar: true, targetBand: true,
      examDate: true, createdAt: true, emailVerified: true, twoFactorEnabled: true,
      tokenVersion: true, deletedAt: true, lastLoginAt: true, lastLoginIp: true,
    },
  });
  if (!user || user.deletedAt) return null;
  if (user.tokenVersion !== session.tokenVersion) return null;
  return user;
}

export async function issueSession(user) {
  const token = signToken({ userId: user.id, tokenVersion: user.tokenVersion ?? 0 });
  (await cookies()).set(TOKEN_COOKIE, token, cookieOptions(TOKEN_DAYS * 24 * 60 * 60));
}

/** Sign out every device by invalidating all issued tokens. */
export function revokeAllSessions(userId) {
  return prisma.user.update({
    where: { id: userId },
    data: { tokenVersion: { increment: 1 } },
  });
}

export function publicUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    targetBand: user.targetBand,
    examDate: user.examDate,
    emailVerified: user.emailVerified ?? false,
    twoFactorEnabled: user.twoFactorEnabled ?? false,
    createdAt: user.createdAt,
  };
}

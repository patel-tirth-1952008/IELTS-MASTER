const fs = require('fs');
const path = require('path');

const authContent = `import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { signToken, verifyToken } from "@/lib/jwt";

export const TOKEN_COOKIE = "ielts_token";
const TOKEN_DAYS = 7;

export async function hashPassword(plain) {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain, hash) {
  if (!plain || !hash) return false;
  try {
    return await bcrypt.compare(plain, hash);
  } catch {
    return false;
  }
}

export function setAuthCookie(token) {
  try {
    cookies().set(TOKEN_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: TOKEN_DAYS * 24 * 60 * 60,
    });
  } catch (e) {}
}

export function clearAuthCookie() {
  try {
    cookies().set(TOKEN_COOKIE, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
  } catch (e) {}
}

export function getTokenFromCookies() {
  try {
    return cookies().get(TOKEN_COOKIE)?.value ?? null;
  } catch {
    return null;
  }
}

export function getCurrentUser() {
  const token = getTokenFromCookies();
  const decoded = verifyToken(token);
  if (!decoded?.userId) return null;
  return {
    userId: decoded.userId,
    email: decoded.email ?? null,
    role: decoded.role ?? "USER",
    tokenVersion: decoded.tokenVersion ?? decoded.v ?? 0,
  };
}

export async function getSessionUser({ requireVerified = false } = {}) {
  const session = getCurrentUser();
  if (!session?.userId) return null;
  try {
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatar: true,
        targetBand: true,
        examDate: true,
        createdAt: true,
        emailVerified: true,
        twoFactorEnabled: true,
        tokenVersion: true,
        deletedAt: true,
      },
    });
    if (!user || user.deletedAt) return null;
    if ((user.tokenVersion ?? 0) !== (session.tokenVersion ?? 0)) return null;
    if (requireVerified && !user.emailVerified) return null;
    return user;
  } catch (err) {
    console.error("[auth:getSessionUser]", err?.message ?? err);
    return null;
  }
}

export async function issueSession(user) {
  const token = signToken({
    userId: user.id,
    email: user.email,
    role: user.role ?? "USER",
    tokenVersion: user.tokenVersion ?? 0,
  });
  setAuthCookie(token);
  return { token };
}

export async function revokeAllSessions(userId) {
  if (!userId) return;
  try {
    await prisma.user.update({
      where: { id: userId },
      data: { tokenVersion: { increment: 1 } },
    });
  } catch (err) {
    console.error("[auth:revokeAllSessions]", err?.message ?? err);
  }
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
    avatar: user.avatar,
    emailVerified: user.emailVerified ?? false,
    twoFactorEnabled: user.twoFactorEnabled ?? false,
    createdAt: user.createdAt,
  };
}

export async function requireAuth(req) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return user;
}
`;

fs.writeFileSync(path.join(process.cwd(), 'src', 'lib', 'auth.js'), authContent, 'utf8');
console.log('? Successfully added issueSession export to src/lib/auth.js!');

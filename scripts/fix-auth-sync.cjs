const fs = require('fs');
const path = require('path');

// 1. Ensure src/lib/jwt.js is using clean native Node crypto
const jwtContent = `import crypto from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET || 'default_jwt_secret_must_be_at_least_32_characters_long_for_security';

function base64UrlEncode(str) {
  return Buffer.from(str)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\\+/g, '-')
    .replace(/\\//g, '_');
}

function base64UrlDecode(str) {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  return Buffer.from(base64, 'base64').toString('utf8');
}

export function signToken(payload, expiresInSeconds = 604800) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const expPayload = { ...payload, iat: now, exp: now + expiresInSeconds };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(expPayload));
  const dataToSign = encodedHeader + '.' + encodedPayload;

  const signature = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(dataToSign)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\\+/g, '-')
    .replace(/\\//g, '_');

  return dataToSign + '.' + signature;
}

export function verifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [encodedHeader, encodedPayload, signature] = parts;
  const dataToSign = encodedHeader + '.' + encodedPayload;

  const expectedSignature = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(dataToSign)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\\+/g, '-')
    .replace(/\\//g, '_');

  if (signature !== expectedSignature) return null;

  try {
    const payload = JSON.parse(base64UrlDecode(encodedPayload));
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) return null;
    return payload;
  } catch (err) {
    return null;
  }
}

export const signJwt = signToken;
export const verifyJwt = verifyToken;
`;

fs.writeFileSync(path.join(process.cwd(), 'src', 'lib', 'jwt.js'), jwtContent, 'utf8');
console.log('? Updated src/lib/jwt.js');

// 2. Sync src/lib/auth.js to use src/lib/jwt.js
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
        id: true, email: true, name: true, role: true, avatar: true,
        targetBand: true, examDate: true, createdAt: true,
        emailVerified: true, twoFactorEnabled: true, tokenVersion: true,
        deletedAt: true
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
console.log('? Updated src/lib/auth.js');

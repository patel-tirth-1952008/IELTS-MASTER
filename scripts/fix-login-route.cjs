const fs = require('fs');
const path = require('path');

const loginRouteContent = `import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signToken } from "@/lib/jwt";
import { checkRateLimit } from "@/lib/rateLimitRedis";
import { AUTH_GENERIC_ERROR, responseJitter } from "@/lib/antiEnum";
import { methodGuard } from "@/lib/methodGuard";
import { checkAccountLock, recordFailedLogin, clearAccountLock } from "@/lib/accountLock";

export async function POST(req) {
  const methodBlock = methodGuard(req, ["POST"]);
  if (methodBlock) return methodBlock;

  await responseJitter();

  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const rateCheck = await checkRateLimit(ip, 5, 60);
  if (!rateCheck.allowed) {
    return NextResponse.json({ error: "Too many login attempts. Please try again in a minute." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const { email, password } = body || {};

    if (!email || !password) {
      return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const lockStatus = await checkAccountLock(normalizedEmail);
    if (lockStatus.isLocked) {
      return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    const storedHash = user?.password || user?.passwordHash;

    if (!user || !storedHash || user.deletedAt) {
      await recordFailedLogin(normalizedEmail);
      return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 });
    }

    const passwordValid = await bcrypt.compare(password, storedHash);
    if (!passwordValid) {
      await recordFailedLogin(normalizedEmail);
      return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 });
    }

    await clearAccountLock(normalizedEmail);

    const token = await signToken({
      userId: user.id,
      email: user.email,
      role: user.role || "USER",
      tokenVersion: user.tokenVersion || 0,
    });

    const response = NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role || "USER",
      },
    });

    response.cookies.set("ielts_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(AUTH_GENERIC_ERROR, { status: 401 });
  }
}
`;

fs.writeFileSync(path.join(process.cwd(), 'src', 'app', 'api', 'auth', 'login', 'route.js'), loginRouteContent, 'utf8');
console.log('? Successfully updated src/app/api/auth/login/route.js!');

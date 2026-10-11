import { NextResponse } from 'next/server';
import { safeRedirectUrl } from '@/lib/redirectGuard';

export function middleware(req) {
  const res = NextResponse.next();
  const path = req.nextUrl.pathname;

  // Protect /admin routes server-side
  if (path.startsWith('/admin') || path.startsWith('/api/admin')) {
    const token = req.cookies.get('ielts_token');
    if (!token) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  // Set security headers
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('X-DNS-Prefetch-Control', 'on');
  res.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  
  return res;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};

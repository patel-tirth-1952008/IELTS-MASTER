import { NextResponse } from 'next/server';

export function middleware(req) {
  const res = NextResponse.next();
  const path = req.nextUrl.pathname;
  const token = req.cookies.get('ielts_token')?.value;

  // Protected routes requiring login
  const protectedRoutes = ['/dashboard', '/results', '/admin'];
  const isProtectedRoute = protectedRoutes.some(route => path === route || path.startsWith(route + '/'));

  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('from', path);
    return NextResponse.redirect(loginUrl);
  }

  // Security Headers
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

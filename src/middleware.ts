import { NextRequest, NextResponse } from 'next/server';
import { getSession } from './lib/auth';

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};

export async function middleware(request: NextRequest) {
  const session = await getSession();
  const { pathname } = request.nextUrl;

  const isLoginPage = pathname === '/admin/login';

  // Handle the root /admin route
  if (pathname === '/admin') {
    const url = session ? '/admin/dashboard' : '/admin/login';
    return NextResponse.redirect(new URL(url, request.url));
  }

  // If user is logged in and tries to access login page, redirect to dashboard
  if (session && isLoginPage) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  // If user is trying to access a protected admin route without a session, redirect to login
  if (!session && pathname.startsWith('/admin/dashboard')) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  return NextResponse.next();
}

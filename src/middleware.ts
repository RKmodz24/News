import { NextRequest, NextResponse } from 'next/server';
import { getSession } from './lib/auth';

export const config = {
  matcher: ['/admin/:path*'],
};

export async function middleware(request: NextRequest) {
  const session = await getSession();
  const { pathname } = request.nextUrl;

  // If user is trying to access login page but is already logged in, redirect to dashboard
  if (session && pathname === '/admin') {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  // If user is trying to access a protected admin route without a session, redirect to login
  if (!session && pathname.startsWith('/admin/dashboard')) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

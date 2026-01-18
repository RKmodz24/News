import { NextRequest, NextResponse } from 'next/server';

// All authentication logic is now handled client-side with Firebase.
// This middleware is no longer needed for auth protection.
export function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
    // We keep the matcher to potentially add other middleware logic later,
    // but it no longer handles authentication redirects.
    matcher: ['/admin/:path*'],
};

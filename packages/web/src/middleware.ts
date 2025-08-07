import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Check if the request is for a provider route
  if (request.nextUrl.pathname.startsWith('/provider')) {
    // Allow access to login and register pages
    if (
      request.nextUrl.pathname === '/provider/login' ||
      request.nextUrl.pathname === '/provider/register'
    ) {
      return NextResponse.next();
    }

    // For other provider routes, we'll check auth on the client side
    // In production, you'd want to verify the JWT token here
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/provider/:path*',
};
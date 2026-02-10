import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Define supported locales
const locales = ['en', 'zh', 'zh-TW'];

// Get locale from pathname
function getLocale(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if pathname starts with a locale
  for (const locale of locales) {
    if (pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`) {
      return locale;
    }
  }
  
  // Default to English
  return 'en';
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Skip proxy for static files, API routes, and _next
  if (
    pathname.includes('.') || // Static files
    pathname.includes('/api/') || // API routes
    pathname.includes('/_next') || // Next.js internals
    pathname.includes('/favicon.ico') ||
    pathname.includes('/robots.txt') ||
    pathname.includes('/sitemap.xml')
  ) {
    return;
  }
  
  // Check if pathname starts with a locale
  const locale = getLocale(request);
  
  // Continue with the request
  return NextResponse.rewrite(request.nextUrl);
}

// Configure which paths the proxy should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
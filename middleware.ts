import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import createIntlMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Create next-intl middleware
const intlMiddleware = createIntlMiddleware(routing);

// Routes that don't require authentication (with or without locale prefix)
const publicRoutes = ["/access", "/api/auth/verify", "/api/auth/logout", "/en/access", "/es/access", "/fr/access"];

// Admin routes that require authentication
const adminRoutes = ["/admin"];

// Security headers to add to all responses
const securityHeaders = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
};

// Content Security Policy
const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data:;
  font-src 'self';
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  upgrade-insecure-requests;
`;

function isAdminRoute(pathname: string): boolean {
  return adminRoutes.some((route) => pathname.startsWith(route));
}

function isPublicRoute(pathname: string): boolean {
  return publicRoutes.some((route) => pathname.startsWith(route));
}

function isApiRoute(pathname: string): boolean {
  return pathname.startsWith("/api/");
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = request.cookies.get("site_session");
  const isAuthenticated = session?.value === "authenticated";

  // Handle admin routes first (outside i18n)
  if (isAdminRoute(pathname)) {
    if (!isAuthenticated) {
      const url = request.nextUrl.clone();
      url.pathname = "/access";
      url.searchParams.set("redirect", pathname);
      return NextResponse.redirect(url);
    }
    
    // Admin routes skip i18n middleware
    const response = NextResponse.next();
    
    // Add security headers
    Object.entries(securityHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });
    response.headers.set(
      'Content-Security-Policy',
      cspHeader.replace(/\s{2,}/g, ' ').trim()
    );
    
    return response;
  }

  // Handle API routes (skip i18n middleware)
  if (isApiRoute(pathname)) {
    const response = NextResponse.next();
    
    // Add security headers
    Object.entries(securityHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });
    response.headers.set(
      'Content-Security-Policy',
      cspHeader.replace(/\s{2,}/g, ' ').trim()
    );
    
    return response;
  }

  // Handle i18n routes
  const intlResponse = intlMiddleware(request);
  
  // If next-intl returns a redirect, return that response
  if (intlResponse.status !== 200) {
    return intlResponse;
  }

  let response: NextResponse;

  // Allow public routes
  if (isPublicRoute(pathname)) {
    response = intlResponse;
  }
  // Check for auth cookie on protected routes
  else if (!isAuthenticated) {
    const url = request.nextUrl.clone();
    // Check if pathname already has locale prefix
    const localeMatch = pathname.match(/^\/(en|es|fr)\//);
    if (localeMatch) {
      url.pathname = `/${localeMatch[1]}/access`;
    } else {
      url.pathname = "/access";
    }
    url.searchParams.set("redirect", pathname);
    response = NextResponse.redirect(url);
  } else {
    response = intlResponse;
  }

  // Add security headers
  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  // Add CSP header
  response.headers.set(
    'Content-Security-Policy',
    cspHeader.replace(/\s{2,}/g, ' ').trim()
  );

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};

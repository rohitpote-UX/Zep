import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Ensure /en prefix never becomes a live route or unnecessary redirect
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const notFoundUrl = request.nextUrl.clone();
    notFoundUrl.pathname = "/_en_prefix_disabled";
    return NextResponse.rewrite(notFoundUrl);
  }

  return handleI18nRouting(request);
}

export const config = {
  // Exclude API routes, Next.js internals, Vercel internals, and static assets with extensions
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};

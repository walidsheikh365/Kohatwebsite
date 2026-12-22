import { NextResponse, type NextRequest } from "next/server";

/**
 * English lives at unprefixed URLs ("/about") and Urdu under "/ur". Internally every page sits in app/[lang],
 * so English requests are rewritten to "/en/..." and direct "/en/..." URLs are redirected to the clean URL.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/ur" || pathname.startsWith("/ur/")) return NextResponse.next();

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals and any file with an extension (images, robots.txt, sitemap.xml, icon.svg).
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};

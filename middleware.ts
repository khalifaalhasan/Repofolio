import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Only auto-detect once — if cookie already set, respect user's choice
  if (!request.cookies.get("lang")) {
    const accept = request.headers.get("accept-language") ?? "";
    // Check for Indonesian locale (id, id-ID)
    const isIndonesian = /\bid(-[A-Z]{2})?\b/i.test(accept);
    response.cookies.set("lang", isIndonesian ? "id" : "en", {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|api).*)"],
};

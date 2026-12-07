import { NextResponse } from "next/server";

import { CSRF_COOKIE, createCsrfToken, csrfCookieSecure } from "@/lib/csrf";
import { isTrustedPageRequest } from "@/lib/origin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  if (!isTrustedPageRequest(request)) {
    return NextResponse.json(
      { ok: false },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  const token = createCsrfToken();
  const response = NextResponse.json(
    { csrfToken: token },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set({
    name: CSRF_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "strict",
    secure: csrfCookieSecure(),
    path: "/",
    maxAge: 60 * 60 * 4,
  });
  return response;
}

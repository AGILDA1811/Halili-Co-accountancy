import { NextResponse, type NextRequest } from "next/server";

import {
  baselineSecurityHeaders,
  contentSecurityPolicy,
  createNonce,
} from "@/lib/security-headers";

const MAX_CONTACT_BYTES = 16_384;

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/api/contact" && request.method === "POST") {
    const length = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(length) && length > MAX_CONTACT_BYTES) {
      return NextResponse.json(
        { ok: false, message: "That message is too long." },
        { status: 413, headers: { "Cache-Control": "no-store" } },
      );
    }
  }

  const nonce = createNonce();
  const csp = contentSecurityPolicy(nonce);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("content-security-policy", csp);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  response.headers.set("Content-Security-Policy", csp);
  for (const header of baselineSecurityHeaders()) {
    response.headers.set(header.key, header.value);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};

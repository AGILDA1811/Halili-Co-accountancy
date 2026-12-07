import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { CSRF_COOKIE } from "@/lib/csrf";
import { sendEnquiryEmails } from "@/lib/email";
import { isSameOriginRequest } from "@/lib/origin";
import { processEnquiry } from "@/lib/process-enquiry";
import { allowTurnstileBypass } from "@/lib/production";
import { clientIp, limitEnquiry } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, message: "We could not read that message." },
      { status: 415, headers: { "Cache-Control": "no-store" } },
    );
  }

  const rawBody = await request.text();
  const headerLength = Number(request.headers.get("content-length") ?? rawBody.length);
  const jar = await cookies();
  const result = await processEnquiry(
    {
      originOk: isSameOriginRequest(request),
      contentLength: Number.isFinite(headerLength) ? headerLength : rawBody.length,
      rawBody,
      cookieToken: jar.get(CSRF_COOKIE)?.value,
      ip: clientIp(request),
    },
    {
      rateLimit: limitEnquiry,
      verifyTurnstile,
      sendEmails: sendEnquiryEmails,
      allowBypass: allowTurnstileBypass(request),
    },
  );

  return NextResponse.json(result.body, {
    status: result.status,
    headers: {
      "Cache-Control": "no-store",
      ...(result.retryAfter ? { "Retry-After": String(result.retryAfter) } : {}),
    },
  });
}

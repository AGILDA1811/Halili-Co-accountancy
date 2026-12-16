import { enquirySchema, friendlyFieldErrors, type EnquiryInput } from "@/lib/enquiry";
import { messageBody, oneLine } from "@/lib/sanitize";
import { tokensMatch } from "@/lib/tokens";
import type { LimitResult } from "@/lib/rate-limit";

const MAX_BODY = 16_384;

export type ProcessResult = {
  status: number;
  body: {
    ok: boolean;
    message?: string;
    fieldErrors?: Record<string, string>;
    delivered?: boolean;
  };
  retryAfter?: number;
};

export type EnquiryDeps = {
  rateLimit: (ip: string) => Promise<LimitResult>;
  verifyTurnstile: (token: string, ip: string) => Promise<boolean>;
  sendEmails: (enquiry: EnquiryInput) => Promise<{ delivered: true }>;
  allowBypass: boolean;
};

function cleanEnquiry(input: EnquiryInput): EnquiryInput {
  return {
    ...input,
    name: oneLine(input.name),
    email: oneLine(input.email).toLowerCase(),
    businessName: oneLine(input.businessName),
    helpWith: messageBody(input.helpWith),
    message: messageBody(input.message),
    csrfToken: input.csrfToken,
    turnstileToken: input.turnstileToken,
    company_website: undefined,
  };
}

export async function processEnquiry(
  input: {
    originOk: boolean;
    contentLength: number;
    rawBody: string;
    cookieToken: string | undefined;
    ip: string;
  },
  deps: EnquiryDeps,
): Promise<ProcessResult> {
  if (input.contentLength > MAX_BODY || input.rawBody.length > MAX_BODY) {
    return { status: 413, body: { ok: false, message: "That message is too long." } };
  }
  if (!input.originOk) {
    return {
      status: 403,
      body: { ok: false, message: "Refresh the page and try again." },
    };
  }

  const limit = await deps.rateLimit(input.ip);
  if (!limit.ok) {
    return {
      status: 429,
      retryAfter: limit.retryAfter,
      body: { ok: false, message: "Please wait a few minutes and try again." },
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(input.rawBody) as unknown;
  } catch {
    return {
      status: 400,
      body: { ok: false, message: "We could not read that message." },
    };
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return {
      status: 400,
      body: { ok: false, message: "We could not read that message." },
    };
  }

  const honeypot = "company_website" in parsed ? parsed.company_website : "";
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { status: 200, body: { ok: true } };
  }

  const token =
    "csrfToken" in parsed && typeof parsed.csrfToken === "string" ? parsed.csrfToken : "";
  if (!input.cookieToken || !tokensMatch(token, input.cookieToken)) {
    return {
      status: 403,
      body: { ok: false, message: "Refresh the page and try again." },
    };
  }

  const result = enquirySchema.safeParse({ ...parsed, company_website: "" });
  if (!result.success) {
    return {
      status: 400,
      body: {
        ok: false,
        message: "Please check the form and try again.",
        fieldErrors: friendlyFieldErrors(result.error),
      },
    };
  }

  const enquiry = cleanEnquiry(result.data);
  const turnstileToken = enquiry.turnstileToken?.trim() ?? "";
  if (!deps.allowBypass) {
    const passed = turnstileToken
      ? await deps.verifyTurnstile(turnstileToken, input.ip)
      : false;
    if (!passed) {
      return {
        status: 400,
        body: {
          ok: false,
          message: "Confirm you are not a robot and try again.",
          fieldErrors: { turnstileToken: "Confirm you are not a robot and try again." },
        },
      };
    }
  }

  try {
    await deps.sendEmails(enquiry);
    return {
      status: 200,
      body: {
        ok: true,
        delivered: true,
        message:
          "We review every enquiry personally, and if we're a good fit we'll be in touch with the next step.",
      },
    };
  } catch (error) {
    const code = error instanceof Error ? error.message : "";
    if (code === "NOT_CONFIGURED") {
      return {
        status: 503,
        body: {
          ok: false,
          delivered: false,
          message:
            "We could not send your message just now. Please email info@haliliaccountancy.co.uk directly.",
        },
      };
    }
    console.error("enquiry_processing_failed");
    return {
      status: 502,
      body: {
        ok: false,
        message:
          "We could not send your message just now. Please email info@haliliaccountancy.co.uk directly.",
      },
    };
  }
}

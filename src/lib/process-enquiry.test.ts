import { describe, expect, it, vi } from "vitest";

import type { EnquiryInput } from "@/lib/enquiry";
import { processEnquiry, type EnquiryDeps } from "@/lib/process-enquiry";

const token = "a".repeat(43);

const payload = {
  name: "Ada Lovelace",
  email: "ada@example.co.uk",
  businessName: "",
  businessType: "Sole trader",
  companyRegistered: "N/a",
  hasAccountant: "No",
  helpWith: "VAT returns.",
  message: "We sell prints.",
  updatesOptIn: true,
  company_website: "",
  csrfToken: token,
  turnstileToken: "",
};

function deps(overrides: Partial<EnquiryDeps> = {}): EnquiryDeps {
  return {
    rateLimit: vi.fn().mockResolvedValue({ ok: true }),
    verifyTurnstile: vi.fn().mockResolvedValue(true),
    sendEmails: vi.fn().mockResolvedValue({ delivered: true }),
    allowBypass: true,
    ...overrides,
  };
}

function request(body: unknown, cookie = token) {
  const rawBody = JSON.stringify(body);
  return {
    originOk: true,
    contentLength: rawBody.length,
    rawBody,
    cookieToken: cookie,
    ip: "203.0.113.10",
  };
}

describe("processEnquiry", () => {
  it("sends a valid enquiry", async () => {
    const sendEmails = vi.fn().mockResolvedValue({ delivered: true });
    const result = await processEnquiry(request(payload), deps({ sendEmails }));
    expect(result.status).toBe(200);
    expect(result.body.delivered).toBe(true);
    expect(sendEmails).toHaveBeenCalledOnce();
    const sent = sendEmails.mock.calls[0]?.[0] as EnquiryInput;
    expect(sent.email).toBe("ada@example.co.uk");
  });

  it("rejects a cross-site request before emailing", async () => {
    const sendEmails = vi.fn();
    const result = await processEnquiry(
      { ...request(payload), originOk: false },
      deps({ sendEmails }),
    );
    expect(result.status).toBe(403);
    expect(sendEmails).not.toHaveBeenCalled();
  });

  it("rejects a token that does not match the cookie", async () => {
    const result = await processEnquiry(request(payload, "b".repeat(43)), deps());
    expect(result.status).toBe(403);
  });

  it("pretends success when the honeypot is filled", async () => {
    const sendEmails = vi.fn();
    const result = await processEnquiry(
      request({ ...payload, company_website: "https://spam.example" }),
      deps({ sendEmails }),
    );
    expect(result.status).toBe(200);
    expect(result.body.ok).toBe(true);
    expect(sendEmails).not.toHaveBeenCalled();
  });

  it("returns field errors without echoing the bad value", async () => {
    const result = await processEnquiry(
      request({ ...payload, email: "not-an-email" }),
      deps(),
    );
    expect(result.status).toBe(400);
    expect(result.body.fieldErrors?.email).toBe("Enter a valid email address.");
    expect(JSON.stringify(result.body)).not.toContain("not-an-email");
  });

  it("requires Turnstile unless the local test bypass is on", async () => {
    const result = await processEnquiry(request(payload), deps({ allowBypass: false }));
    expect(result.status).toBe(400);
    expect(result.body.fieldErrors?.turnstileToken).toBeTruthy();
  });

  it("rate limits", async () => {
    const result = await processEnquiry(
      request(payload),
      deps({ rateLimit: vi.fn().mockResolvedValue({ ok: false, retryAfter: 30 }) }),
    );
    expect(result.status).toBe(429);
    expect(result.retryAfter).toBe(30);
  });

  it("does not claim the message was sent when email is not configured", async () => {
    const result = await processEnquiry(
      request(payload),
      deps({
        sendEmails: vi.fn().mockRejectedValue(new Error("NOT_CONFIGURED")),
      }),
    );
    expect(result.status).toBe(503);
    expect(result.body.delivered).toBe(false);
  });
});

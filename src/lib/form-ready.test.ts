import { afterEach, describe, expect, it, vi } from "vitest";

import { contactFormReady } from "@/lib/form-ready";

function configure(overrides: Record<string, string> = {}) {
  const env: Record<string, string> = {
    VERCEL_ENV: "production",
    ENFORCE_PRODUCTION_SECRETS: "true",
    RESEND_API_KEY: "re_live_key",
    EMAIL_FROM: "Halili & Co <notifications@example.co.uk>",
    CONTACT_TO: "info@example.co.uk",
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "0x4AAAAAAAreal",
    TURNSTILE_SECRET_KEY: "0x4AAAAAAArealsecret",
    ...overrides,
  };
  for (const [key, value] of Object.entries(env)) {
    vi.stubEnv(key, value);
  }
}

describe("contactFormReady", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("always shows the form outside real production", () => {
    configure({ VERCEL_ENV: "", ENFORCE_PRODUCTION_SECRETS: "false", RESEND_API_KEY: "" });
    expect(contactFormReady()).toBe(true);
  });

  it("shows the form in production once Resend and Turnstile are set", () => {
    configure();
    expect(contactFormReady()).toBe(true);
  });

  it("hides the form in production without a Resend key", () => {
    configure({ RESEND_API_KEY: "" });
    expect(contactFormReady()).toBe(false);
  });

  it("hides the form in production with Turnstile test keys", () => {
    configure({
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
      TURNSTILE_SECRET_KEY: "1x0000000000000000000000000000000AA",
    });
    expect(contactFormReady()).toBe(false);
  });
});

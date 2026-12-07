import { afterEach, describe, expect, it, vi } from "vitest";

import { allowTurnstileBypass, turnstileSecretAllowed } from "@/lib/production";

const secret = "ci-e2e-secret-value";

function request(host: string) {
  return new Request("https://example.test/api/contact", {
    method: "POST",
    headers: { host, "x-e2e-secret": secret },
  });
}

describe("production guards", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("allows the end-to-end bypass only on localhost", () => {
    vi.stubEnv("E2E_TURNSTILE_BYPASS", "1");
    vi.stubEnv("E2E_SECRET", secret);
    vi.stubEnv("VERCEL_ENV", "");
    vi.stubEnv("ENFORCE_PRODUCTION_SECRETS", "false");
    expect(allowTurnstileBypass(request("127.0.0.1:3099"))).toBe(true);
    expect(allowTurnstileBypass(request("haliliaccountancy.co.uk"))).toBe(false);
  });

  it("refuses the bypass and dummy Turnstile keys on a real production deploy", () => {
    vi.stubEnv("E2E_TURNSTILE_BYPASS", "1");
    vi.stubEnv("E2E_SECRET", secret);
    vi.stubEnv("VERCEL_ENV", "production");
    expect(allowTurnstileBypass(request("127.0.0.1:3099"))).toBe(false);
    expect(turnstileSecretAllowed("1x0000000000000000000000000000000AA")).toBe(false);
    expect(turnstileSecretAllowed("real-secret-from-cloudflare")).toBe(true);
  });
});

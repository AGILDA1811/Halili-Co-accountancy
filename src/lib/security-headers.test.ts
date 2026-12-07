import { describe, expect, it } from "vitest";

import { contentSecurityPolicy } from "@/lib/security-headers";

describe("contentSecurityPolicy", () => {
  it("uses a nonce and does not allow unsafe-inline", () => {
    const policy = contentSecurityPolicy("abc+def=");
    expect(policy).toContain("'nonce-abc+def='");
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy).toContain("object-src 'none'");
    expect(policy).not.toContain("unsafe-inline");
    expect(policy).toContain("https://challenges.cloudflare.com");
  });
});

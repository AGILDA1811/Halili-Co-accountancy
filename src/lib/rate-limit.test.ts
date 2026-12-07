import { afterEach, describe, expect, it, vi } from "vitest";

import { limitEnquiry, limitInMemory, resetRateLimit } from "@/lib/rate-limit";

describe("limitInMemory", () => {
  it("blocks the sixth attempt inside the window", () => {
    const now = 1_000_000;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect(limitInMemory("ada", 5, 60_000, now + attempt).ok).toBe(true);
    }
    const blocked = limitInMemory("ada", 5, 60_000, now + 5);
    expect(blocked.ok).toBe(false);
  });
});

describe("limitEnquiry", () => {
  afterEach(() => {
    resetRateLimit();
    vi.unstubAllEnvs();
  });

  it("uses Upstash when it is configured", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://example.upstash.io");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "token");
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify([{ result: 1 }, { result: 1 }]), { status: 200 }),
    );
    const result = await limitEnquiry("203.0.113.5", fetchImpl);
    expect(result.ok).toBe(true);
    expect(fetchImpl).toHaveBeenCalledOnce();
  });

  it("falls back to memory when Upstash errors", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://example.upstash.io");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "token");
    const fetchImpl = vi.fn<typeof fetch>().mockRejectedValue(new Error("down"));
    const result = await limitEnquiry("203.0.113.8", fetchImpl);
    expect(result.ok).toBe(true);
  });
});

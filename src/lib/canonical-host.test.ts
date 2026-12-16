import { describe, expect, it } from "vitest";

import { canonicalRedirectUrl } from "@/lib/canonical-host";

const canonical = "https://haliliaccountancy.co.uk";

function redirect(url: string, env: string | undefined = "production") {
  const parsed = new URL(url);
  return canonicalRedirectUrl(parsed, parsed.host, canonical, env)?.toString() ?? null;
}

describe("canonicalRedirectUrl", () => {
  it("sends the vercel.app address to the domain, keeping path and query", () => {
    expect(redirect("https://halili-co-accountancy.vercel.app/privacy?x=1")).toBe(
      "https://haliliaccountancy.co.uk/privacy?x=1",
    );
  });

  it("sends www to the bare domain", () => {
    expect(redirect("https://www.haliliaccountancy.co.uk/")).toBe(
      "https://haliliaccountancy.co.uk/",
    );
  });

  it("leaves the canonical host alone", () => {
    expect(redirect("https://haliliaccountancy.co.uk/terms")).toBeNull();
  });

  it("does nothing on preview deploys or locally", () => {
    expect(redirect("https://halili-git-branch.vercel.app/", "preview")).toBeNull();
    expect(redirect("http://localhost:3000/", "")).toBeNull();
  });
});

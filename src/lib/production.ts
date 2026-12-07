import { tokensMatch } from "@/lib/tokens";

const dummyTurnstileSecrets = new Set([
  "1x0000000000000000000000000000000AA",
  "2x0000000000000000000000000000000AA",
  "3x0000000000000000000000000000000AA",
]);

/** Real deploys set VERCEL_ENV or ENFORCE_PRODUCTION_SECRETS. Local `next start` does not. */
export function isRealProduction(): boolean {
  return (
    process.env.VERCEL_ENV === "production" || process.env.ENFORCE_PRODUCTION_SECRETS === "true"
  );
}

export function turnstileSecretAllowed(secret: string | undefined): boolean {
  if (!secret) {
    return false;
  }
  if (!isRealProduction()) {
    return true;
  }
  return !dummyTurnstileSecrets.has(secret) && !secret.startsWith("1x000") && !secret.startsWith("2x000");
}

/**
 * Playwright can skip the widget only from localhost, and never on a real production deploy.
 * A leaked flag on the public hostname does nothing.
 */
export function allowTurnstileBypass(request: Request): boolean {
  if (process.env.E2E_TURNSTILE_BYPASS !== "1") {
    return false;
  }
  if (isRealProduction()) {
    return false;
  }
  const host = request.headers.get("host") ?? "";
  if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host)) {
    return false;
  }
  const expected = process.env.E2E_SECRET ?? "";
  const given = request.headers.get("x-e2e-secret") ?? "";
  if (expected.length < 16) {
    return false;
  }
  return tokensMatch(given, expected);
}

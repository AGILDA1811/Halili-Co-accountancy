import { emailConfigured } from "@/lib/email";
import { isRealProduction, turnstileSecretAllowed } from "@/lib/production";

/**
 * On a real production deploy the enquiry form is shown only once Resend and
 * Cloudflare Turnstile are configured. Until then visitors get an email link
 * instead of a form that cannot deliver. Local development always shows it.
 */
export function contactFormReady(): boolean {
  if (!isRealProduction()) {
    return true;
  }
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
  return (
    emailConfigured() &&
    turnstileSecretAllowed(process.env.TURNSTILE_SECRET_KEY) &&
    siteKey !== "" &&
    !siteKey.startsWith("1x000") &&
    !siteKey.startsWith("2x000") &&
    !siteKey.startsWith("3x000")
  );
}

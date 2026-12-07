import { randomBytes } from "node:crypto";

export const CSRF_COOKIE = "hc_csrf";

export function createCsrfToken(): string {
  return randomBytes(32).toString("base64url");
}

export function csrfCookieSecure(): boolean {
  return (process.env.SITE_URL ?? "").startsWith("https://");
}

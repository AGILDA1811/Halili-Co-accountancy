/**
 * On the live Vercel deploy, send visitors who arrive on another hostname
 * (www, or the project's *.vercel.app address) to the canonical origin.
 * Preview deploys and local development are left alone.
 */
export function canonicalRedirectUrl(
  requestUrl: URL,
  host: string | null,
  canonicalOrigin: string,
  vercelEnv: string | undefined,
): URL | null {
  if (vercelEnv !== "production" || !host) {
    return null;
  }
  const canonical = new URL(canonicalOrigin);
  if (host.toLowerCase() === canonical.host) {
    return null;
  }
  return new URL(`${requestUrl.pathname}${requestUrl.search}`, canonical.origin);
}

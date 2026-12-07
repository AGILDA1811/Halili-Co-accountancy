export function originsMatch(origin: string | null, siteUrl: string | undefined): boolean {
  if (!origin || !siteUrl) {
    return false;
  }
  try {
    return origin === new URL(siteUrl).origin;
  } catch {
    return false;
  }
}

function fetchSiteAllowed(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  return !fetchSite || fetchSite === "same-origin" || fetchSite === "none";
}

export function isSameOriginRequest(request: Request): boolean {
  if (!fetchSiteAllowed(request)) {
    return false;
  }
  return originsMatch(request.headers.get("origin"), process.env.SITE_URL);
}

/** Token issue is a GET. Browsers always send Origin on POST; some GETs omit it. */
export function isTrustedPageRequest(request: Request): boolean {
  if (!fetchSiteAllowed(request)) {
    return false;
  }
  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }
  return originsMatch(origin, process.env.SITE_URL);
}

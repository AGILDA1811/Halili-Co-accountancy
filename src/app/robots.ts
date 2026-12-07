import type { MetadataRoute } from "next";

import { canonicalSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const base = canonicalSiteUrl();
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}

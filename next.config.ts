import type { NextConfig } from "next";

import { baselineSecurityHeaders } from "./src/lib/security-headers";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: baselineSecurityHeaders(),
      },
    ];
  },
};

export default nextConfig;

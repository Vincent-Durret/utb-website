import type { NextConfig } from "next";
import { LEGACY_REDIRECTS } from "./lib/redirects";

const nextConfig: NextConfig = {
  // 404 globale : le site a deux layouts racines (app/[lang] et app/studio).
  experimental: { globalNotFound: true },
  images: {
    minimumCacheTTL: 2678400, // 31 jours
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "www.universterrassesbois.fr",
      },
    ],
  },
  async redirects() {
    return LEGACY_REDIRECTS;
  },
};

export default nextConfig;

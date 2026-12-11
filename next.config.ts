import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Alte Pfade der Vercel-Version auf die URLs aus dem Bauauftrag (MAX-7448)
  async redirects() {
    return [
      { source: "/cones/whitelabel", destination: "/whitelabel", permanent: true },
      { source: "/markets/europe/germany", destination: "/markets/germany", permanent: true },
      { source: "/markets/usa/california", destination: "/markets/california", permanent: true },
      { source: "/compare/white-vs-brown-paper", destination: "/compare/white-vs-brown", permanent: true },
    ];
  },
};

export default nextConfig;

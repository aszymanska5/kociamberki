import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "weu-cdn.sway.static.microsoft" },
      { protocol: "https", hostname: "static.pomagam.pl" }
    ]
  }
};

export default nextConfig;

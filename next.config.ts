import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: githubPages ? "export" : undefined,
  basePath: githubPages ? "/kociamberki" : undefined,
  trailingSlash: githubPages,
  distDir: githubPages ? ".next-pages-build" : undefined,
  images: {
    unoptimized: githubPages,
    remotePatterns: [
      { protocol: "https", hostname: "weu-cdn.sway.static.microsoft" },
      { protocol: "https", hostname: "static.pomagam.pl" }
    ]
  }
};

export default nextConfig;

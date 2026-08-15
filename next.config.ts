import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so Next doesn't infer the home directory
  // (avoids the lockfile-in-home warning on this machine).
  outputFileTracingRoot: process.cwd(),
  images: {
    // Allowlist local images. The catch-all covers query-less local assets;
    // the versioned portrait entry permits the cache-busting `?v=2` query so
    // the replaced (same-filename) photo is served instead of a cached copy.
    localPatterns: [
      { pathname: "/**" },
      { pathname: "/cameron-carter-portfolio.jpg", search: "?v=2" },
    ],
  },
};

export default nextConfig;

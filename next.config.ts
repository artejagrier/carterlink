import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so Next doesn't infer the home directory
  // (avoids the lockfile-in-home warning on this machine).
  outputFileTracingRoot: process.cwd(),
  images: {
    localPatterns: [{ pathname: "/**" }],
  },
};

export default nextConfig;

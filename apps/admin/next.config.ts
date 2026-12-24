import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The shared pieces ship as TSX source; Next compiles them with the app.
  transpilePackages: ["@beauty-bloom/ui"],
  poweredByHeader: false,
  // No generated AGENTS.md files in the repository.
  experimental: { agentUpgrade: false },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;

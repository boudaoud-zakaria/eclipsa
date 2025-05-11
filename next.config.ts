import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    // !! WARN !!
    // This setting should be temporary until you resolve the type issues properly
    ignoreBuildErrors: true,
  },
};

export default nextConfig;

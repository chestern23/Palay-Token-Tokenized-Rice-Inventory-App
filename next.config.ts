import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    allowedDevOrigins: ["26.166.104.41:3000", "localhost:3000"],
  },
};

export default nextConfig;

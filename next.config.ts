import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    unoptimized: true, // For easier deployment and local testing with user images
  },
};

export default nextConfig;

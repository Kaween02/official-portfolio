import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is entirely static (no API routes, no server components that
  // need a runtime), so it exports to plain HTML/CSS/JS in ./out.
  // This lets Netlify serve it as a static site - no Next.js runtime,
  // no server functions, no Node version mismatch.
  output: "export",
  images: {
    unoptimized: true, // required for static export and user images
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: Netlify publishes /out (same setup as the previous portfolio).
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

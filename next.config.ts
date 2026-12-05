import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      { source: "/ko/:path*", destination: "/en/:path*", permanent: false }, // Korean removed for now
    ];
  },
};

export default nextConfig;

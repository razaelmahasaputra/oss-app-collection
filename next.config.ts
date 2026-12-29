import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/t/oss-app-collection",
  partialPrefetching: true,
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

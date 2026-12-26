import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Firebase Hosting에 정적 파일(out/)로 올린다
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

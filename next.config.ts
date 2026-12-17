import type { NextConfig } from "next";

// Static export: `next build` writes a fully static site to `out/`.
// cacheComponents / partialPrefetching are NOT supported with output: "export"
// (node_modules/next/dist/docs/app/guides/static-exports.md), so they stay off.
const nextConfig: NextConfig = {
  // page.dev.tsx files are lab pages: served by `next dev`, never exported to out/.
  pageExtensions: process.env.NODE_ENV === "development" ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],
  output: "export",
  trailingSlash: true,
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

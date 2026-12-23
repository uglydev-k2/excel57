import type { NextConfig } from "next";

// NEXT_PUBLIC_BASE is set only for the GitHub Pages preview, which lives under /excel57.
const base = process.env.NEXT_PUBLIC_BASE || "";

const config: NextConfig = {
  output: "export",
  basePath: base,
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};
export default config;

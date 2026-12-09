import type { NextConfig } from "next";

// Static export: hasil build berupa file statis (folder out/), tanpa server Node.
// BASE_PATH=/ambulance diperlukan jika di-host di GitHub Pages tanpa domain sendiri.
const config: NextConfig = {
  output: "export",
  basePath: process.env.BASE_PATH ?? "",
  images: { unoptimized: true },
};

export default config;

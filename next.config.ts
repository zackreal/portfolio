import type { NextConfig } from "next";
import { BASE_PATH } from "./lib/site";

const nextConfig: NextConfig = {
  output: "export",
  basePath: BASE_PATH,
  turbopack: { root: __dirname },
  images: { unoptimized: true },
};

export default nextConfig;

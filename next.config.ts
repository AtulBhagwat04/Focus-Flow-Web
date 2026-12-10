import type { NextConfig } from "next";

/**
 * Static export: every route is prerendered to HTML in `out/`.
 * The account deletion portal talks to Firebase directly from the browser and
 * delegates the privileged work to a callable Cloud Function, so no Node server
 * is required at runtime.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

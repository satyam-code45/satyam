import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // old domain forwards to the new one, keeping the path
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "satyam-phi.vercel.app" }],
        destination: "https://satyam45-dev.vercel.app/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

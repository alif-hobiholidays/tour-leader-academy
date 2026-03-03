import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kelilingeropa.id",
        pathname: "/wp-content/**",
      },
    ],
  },
};

export default nextConfig;

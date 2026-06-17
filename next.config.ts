import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "content.booqablecdn.com",
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/announcment",
        destination: "/#announcements",
        permanent: false,
      },
      {
        source: "/announcement",
        destination: "/#announcements",
        permanent: false,
      },
      {
        source: "/events",
        destination: "/#announcements",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

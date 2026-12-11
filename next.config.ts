import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.8.15"],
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

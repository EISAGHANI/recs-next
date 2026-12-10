import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/data-collection', destination: '/services', permanent: true },
      { source: '/evaluation', destination: '/services', permanent: true },
      { source: '/implementation', destination: '/services', permanent: true },
      { source: '/technical-assistance', destination: '/services', permanent: true },
      { source: '/company', destination: '/about', permanent: true },
      { source: '/blog/:path*', destination: '/', permanent: true },
      { source: '/our-work/:path*', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;

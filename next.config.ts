import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      { source: '/data-collection', destination: '/services/data-collection', permanent: true },
      { source: '/evaluation', destination: '/services/monitoring-evaluation', permanent: true },
      { source: '/implementation', destination: '/services/implementation', permanent: true },
      { source: '/technical-assistance', destination: '/services/technical-assistance', permanent: true },
      { source: '/company', destination: '/about', permanent: true },
    ];
  },
};

export default nextConfig;

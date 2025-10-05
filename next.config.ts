// next.config.ts - UPDATED VERSION
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static exports for Netlify
  output: 'export',
  
  // Set the base path if your site is not at the root domain
  // basePath: process.env.NODE_ENV === 'production' ? '' : '',
  
  // Configure images
  images: {
    unoptimized: true, // Required for static exports
  },
  
  // Ensure trailing slashes are consistent
  trailingSlash: true,
  
  // Disable powered by header for security
  poweredByHeader: false,
  
  // Configure headers for proper caching of static assets
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
      {
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:all*(svg|jpg|png|ico|json)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'socialupmarketing.in',
          },
        ],
        destination: 'https://www.socialupmarketing.in/:path*',
        permanent: true,
      },
      // 1. Service Slug Standardization
      {
        source: '/services/smm',
        destination: '/services/social-media-marketing',
        permanent: true,
      },
      // 2. Consolidate Duplicate Case Study
      {
        source: '/case-studies/jimmybeverage',
        destination: '/case-studies/jimmys-beverages',
        permanent: true,
      },
      // 3. Clean Stray Leading/Trailing Hyphens
      {
        source: '/case-studies/-hilife-wellness-',
        destination: '/case-studies/hilife-wellness',
        permanent: true,
      },
      {
        source: '/blogs/-what-makes-ugc-content-right-for-premium-brands',
        destination: '/blogs/what-makes-ugc-content-right-for-premium-brands',
        permanent: true,
      },
      {
        source: '/blogs/-brand-getting-views-but-no-sales',
        destination: '/blogs/brand-getting-views-but-no-sales',
        permanent: true,
      },
      {
        source: '/blogs/-hidden-cost-of-cheap-social-media-management',
        destination: '/blogs/hidden-cost-of-cheap-social-media-management',
        permanent: true,
      },
      {
        source: '/blogs/-freelancer-vs-social-media-agency-for-growing-brands',
        destination: '/blogs/freelancer-vs-social-media-agency-for-growing-brands',
        permanent: true,
      },
      {
        source: '/blogs/-ugc-content-for-meta-ads-and-youtube-shorts',
        destination: '/blogs/ugc-content-for-meta-ads-and-youtube-shorts',
        permanent: true,
      },
      {
        source: '/blogs/ugc-video-ads-',
        destination: '/blogs/ugc-video-ads',
        permanent: true,
      },
      // 4. Purge Thin / Test Slugs (301 Redirect to /blogs)
      {
        source: '/blogs/marketing',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blogs/marketing-',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blogs/marketing-insights',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blogs/marketing-insights-',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blogs/marketing-founder-insights',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blogs/founder-marketing-insight',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blogs/founder-marketing-insights',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blogs/insights-marketing-trends',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blogs/marketing-insights-trends',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blogs/marketing-trends',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blogs/ads-marketing',
        destination: '/blogs',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

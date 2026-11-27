import type { NextConfig } from 'next';

import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'dominikrubroeder.dev',
        port: '',
        pathname: '/**'
      }
    ]
  },
  // Text and JSON versions of the pages stay out of search results, so they do
  // not compete with the pages. Crawlers may still read them (`robots.ts`).
  headers: async () =>
    ['/agent-view', '/api/:path*'].map((source) => ({
      source,
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }]
    })),
  redirects: async () => [
    { source: '/projects', destination: '/selected-works', permanent: true },
    {
      source: '/en/projects',
      destination: '/en/selected-works',
      permanent: true
    }
  ],
  logging: {
    fetches: {
      fullUrl: true
    }
  }
};

export default withNextIntl(nextConfig);

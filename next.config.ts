import type { NextConfig } from 'next';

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
  // Old URLs: the former `/en` prefix, the German slug and `/projects`.
  redirects: async () =>
    [
      ['/projects', '/selected-works'],
      ['/en/projects', '/selected-works'],
      ['/ausgewaehlte-projekte', '/selected-works'],
      ['/en', '/'],
      ['/en/:path*', '/:path*']
    ].map(([source, destination]) => ({
      source,
      destination,
      permanent: true
    })),
  logging: {
    fetches: {
      fullUrl: true
    }
  }
};

export default nextConfig;

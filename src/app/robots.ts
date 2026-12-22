import type { MetadataRoute } from 'next';

import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${ROUTING_PUBLIC_DOMAIN}/sitemap.xml`
  };
}

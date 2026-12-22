import type { MetadataRoute } from 'next';

import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';

// Same form as the canonical URL: the home page has no trailing slash.
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/selected-works'].map((path) => ({
    url: `${ROUTING_PUBLIC_DOMAIN}${path}`
  }));
}

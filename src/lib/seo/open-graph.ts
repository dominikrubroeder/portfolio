import type { Metadata } from 'next';

import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';
import {
  SEO_OG_LOCALE,
  SEO_SHARE_IMAGE,
  SEO_SITE_NAME
} from '@/lib/seo/constants';

import type { Page } from '@/lib/seo/alternates';

/**
 * Open Graph data of a page. A page that sets `openGraph` replaces the object of
 * the layout as a whole, so every page builds the complete object here.
 */
export const pageOpenGraph = ({
  href,
  title,
  description,
  imageAlt
}: {
  href: Page;
  title: string;
  description: string;
  imageAlt: string;
}): Metadata['openGraph'] => ({
  title,
  description,
  url: `${ROUTING_PUBLIC_DOMAIN}${href}`,
  siteName: SEO_SITE_NAME,
  images: [{ ...SEO_SHARE_IMAGE, alt: imageAlt }],
  locale: SEO_OG_LOCALE,
  type: 'website'
});

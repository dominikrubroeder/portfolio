import type { Metadata } from 'next';

import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';
import {
  SEO_OG_LOCALES,
  SEO_SHARE_IMAGE,
  SEO_SITE_NAME
} from '@/lib/seo/constants';

import type { Locale } from 'next-intl';

type Page = keyof typeof routing.pathnames;

/**
 * Open Graph data of a page. A page that sets `openGraph` replaces the object of
 * the layout as a whole, so every page builds the complete object here.
 */
export const pageOpenGraph = ({
  href,
  locale,
  title,
  description,
  imageAlt
}: {
  href: Page;
  locale: Locale;
  title: string;
  description: string;
  imageAlt: string;
}): Metadata['openGraph'] => ({
  title,
  description,
  url: `${ROUTING_PUBLIC_DOMAIN}${getPathname({ href, locale })}`,
  siteName: SEO_SITE_NAME,
  images: [{ ...SEO_SHARE_IMAGE, alt: imageAlt }],
  locale: SEO_OG_LOCALES[locale],
  alternateLocale: routing.locales
    .filter((item) => item !== locale)
    .map((item) => SEO_OG_LOCALES[item]),
  type: 'website'
});

import type { MetadataRoute } from 'next';

import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';

import type { Locale } from 'next-intl';

type Page = keyof typeof routing.pathnames;

// Same form as the canonical URL: the German home page has no trailing slash.
const pageUrl = (href: Page, locale: Locale) =>
  `${ROUTING_PUBLIC_DOMAIN}${getPathname({ href, locale })}`.replace(/\/$/, '');

// Every page in every language, each with its language versions.
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(routing.pathnames) as Page[]).flatMap((href) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, pageUrl(href, locale)])
    );

    return routing.locales.map((locale) => ({
      url: pageUrl(href, locale),
      alternates: { languages }
    }));
  });
}

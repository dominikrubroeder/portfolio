import type { Metadata } from 'next';

import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

import type { Locale } from 'next-intl';

type Page = keyof typeof routing.pathnames;

/** Canonical URL and language versions of a page; relative to `metadataBase`. */
export const pageAlternates = (
  href: Page,
  locale: Locale
): Metadata['alternates'] => ({
  canonical: getPathname({ href, locale }),
  languages: {
    ...Object.fromEntries(
      routing.locales.map((item) => [item, getPathname({ href, locale: item })])
    ),
    'x-default': getPathname({ href, locale: routing.defaultLocale })
  }
});

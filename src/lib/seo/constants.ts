import type { Locale } from 'next-intl';

// Full document title of a page: "UX Engineer | <page>, Dominik Rubröder Portfolio".
export const seoTitle = (page: string) =>
  `UX Engineer | ${page}, Dominik Rubröder Portfolio`;

export const SEO_SITE_NAME = 'Dominik Rubröder';

export const SEO_OG_LOCALES: Record<Locale, string> = {
  de: 'de_DE',
  en: 'en_US'
};

export const SEO_SHARE_IMAGE = {
  url: '/avatar-share-image-1200-630.jpg',
  width: 1200,
  height: 630
};

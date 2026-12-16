import { routing } from '@/i18n/routing';
import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';
import { SEO_SITE_NAME } from '@/lib/seo/constants';

import { JSON_LD_KNOWS_ABOUT } from './constants';

import type { Locale } from 'next-intl';

const JOB_TITLE = 'UX Engineer';
const WEBSITE_ID = `${ROUTING_PUBLIC_DOMAIN}/#website`;
const PERSON_ID = `${ROUTING_PUBLIC_DOMAIN}/#person`;

/** Website and person: the same on every page, rendered by the root layout. */
export const getSiteJsonLd = (description: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: ROUTING_PUBLIC_DOMAIN,
      name: `${SEO_SITE_NAME}, ${JOB_TITLE}`,
      description,
      inLanguage: routing.locales,
      author: { '@id': PERSON_ID }
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SEO_SITE_NAME,
      givenName: 'Dominik',
      familyName: 'Rubröder',
      jobTitle: JOB_TITLE,
      description,
      url: ROUTING_PUBLIC_DOMAIN,
      image: {
        '@type': 'ImageObject',
        url: `${ROUTING_PUBLIC_DOMAIN}/avatar.jpg`,
        width: 500,
        height: 500
      },
      sameAs: [
        'https://github.com/dominikrubroeder',
        'https://www.linkedin.com/in/dominik-rubröder-49a63817b',
        'https://x.com/drubroeder'
      ],
      knowsAbout: JSON_LD_KNOWS_ABOUT,
      worksFor: {
        '@type': 'Organization',
        name: 'mediawave commerce GmbH',
        url: 'https://www.mediawave.de'
      },
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'IU International University of Applied Sciences'
      }
    }
  ]
});

type PageData = {
  /** Absolute URL of the page in its language. */
  url: string;
  locale: Locale;
  name: string;
  description: string;
};

/** The home page as a profile page; each language is its own page. */
export const getProfilePageJsonLd = ({
  url,
  locale,
  name,
  description
}: PageData) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${url}#profilepage`,
  url,
  name,
  description,
  inLanguage: locale,
  dateCreated: '2024-01-15',
  isPartOf: { '@id': WEBSITE_ID },
  mainEntity: { '@id': PERSON_ID }
});

/** The projects of the selected works page, in the order the page shows them. */
export const getWorksListJsonLd = ({
  url,
  locale,
  name,
  description,
  works
}: PageData & {
  works: { name: string; url?: string; description?: string }[];
}) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${url}#webpage`,
  url,
  name,
  description,
  inLanguage: locale,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': PERSON_ID },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: works.length,
    itemListElement: works.map((work, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: { '@type': 'CreativeWork', ...work }
    }))
  }
});

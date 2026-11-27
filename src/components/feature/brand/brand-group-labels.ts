import type { Locale } from 'next-intl';

/**
 * German names of the tool and technology groups. The group names in the data
 * are English; a group without an entry (CSS, API, Headless CMS, …) keeps its
 * name, as these are the terms of the trade in German too.
 */
const GROUP_LABELS_DE: Record<string, string> = {
  'AI + Agents': 'KI + Agents',
  Accessibility: 'Barrierefreiheit',
  Authentication: 'Authentifizierung',
  Communication: 'Kommunikation',
  'Design Inspiration': 'Design-Inspiration',
  'Digital Art': 'Digitale Kunst',
  'Docs + Notes': 'Doku + Notizen',
  Form: 'Formulare',
  Image: 'Bilder',
  'Internationalization (i18n)': 'Internationalisierung (i18n)',
  'Markup Language': 'Auszeichnungssprache',
  News: 'Nachrichten',
  Payment: 'Zahlung',
  'Programming Language': 'Programmiersprache',
  'Project Management': 'Projektmanagement',
  'Query Language': 'Abfragesprache',
  'Research + Studies + Statistics': 'Recherche + Studien + Statistiken',
  'Runtime Environment': 'Laufzeitumgebung',
  Search: 'Suche',
  'Shop System + Ecommerce': 'Shopsystem + E-Commerce',
  'Template Engine': 'Template-Engine',
  Testing: 'Testen',
  'UI + Components': 'UI + Komponenten',
  'Version Control': 'Versionsverwaltung'
};

export const getBrandGroupLabel = (group: string, locale: Locale): string =>
  (locale === 'de' ? GROUP_LABELS_DE[group] : undefined) ?? group;

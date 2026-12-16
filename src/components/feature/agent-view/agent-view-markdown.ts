import { getBrandGroupLabel } from '@/components/feature/brand';
import type { Brand } from '@/components/feature/brand';
import { getDesignPrinciples } from '@/components/feature/design-principles';
import { footerCertifications } from '@/components/feature/footer';
import { headerIdentity } from '@/components/feature/header';
import {
  getAboutMe,
  getIntroductionStatements
} from '@/components/feature/introduction';
import type { IntroductionParagraph } from '@/components/feature/introduction';
import {
  getProjects,
  getProjectsHeroBlockquote,
  getParagraphsMarkdown,
  getResponsibilityMarkdown,
  HERO_PROJECT_TITLE
} from '@/components/feature/selected-works';
import { socials } from '@/components/feature/socials';
import {
  mainTechnologies,
  moreTechnologies
} from '@/components/feature/technologies';
import { mainTools, moreTools } from '@/components/feature/tools';

import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';

import type { Locale } from 'next-intl';

const PROFILE_LINK_NAMES = ['GitHub', 'LinkedIn'];

const LABELS: Record<Locale, Record<string, string>> = {
  de: {
    back: 'Zurück zur Website',
    introduction: 'Vorstellung',
    aboutMe: 'Über mich',
    principles: 'Prinzipien',
    mainTools: 'Wichtigste Tools',
    mainTechnologies: 'Wichtigste Technologien',
    moreTools: 'Weitere Tools',
    moreTechnologies: 'Weitere Technologien',
    ongoing: 'heute',
    tools: 'Tools & Ressourcen',
    technologies: 'Technologien',
    fields: 'Verantwortungsbereiche',
    selectedWorks: 'Ausgewählte Projekte',
    certifications: 'Zertifikate'
  },
  en: {
    back: 'Back to the site',
    introduction: 'Introduction',
    aboutMe: 'About me',
    principles: 'Principles',
    mainTools: 'Main tools',
    mainTechnologies: 'Main technologies',
    moreTools: 'More tools',
    moreTechnologies: 'More technologies',
    ongoing: 'Present',
    tools: 'Tools & Resources',
    technologies: 'Technologies',
    fields: 'Fields',
    selectedWorks: 'Selected works',
    certifications: 'Certifications'
  }
};

const viewProject = (locale: Locale, title: string) =>
  locale === 'de' ? `${title} ansehen` : `View ${title}`;

const absolute = (href: string) =>
  href.startsWith('/') ? `${ROUTING_PUBLIC_DOMAIN}${href}` : href;

const link = (label: string, href: string) => `[${label}](${absolute(href)})`;

const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');

const brandList = (brands: Brand[]) =>
  list(brands.map((brand) => link(brand.name, brand.href)));

const groupedBrands = (
  groups: { group: string; children: Brand[] }[],
  locale: Locale
): string[] =>
  groups
    .map(({ group, children }) => ({
      label: getBrandGroupLabel(group, locale),
      children
    }))
    .sort((a, b) => a.label.localeCompare(b.label, locale))
    .map(
      ({ label, children }) =>
        `#### ${label}\n\n${brandList(
          children.slice().sort((a, b) => a.name.localeCompare(b.name))
        )}`
    );

// A marked term keeps its tooltip text in the markdown: "term (hint)".
const termMarkdown = (text: string, terms: Record<string, string> = {}) =>
  Object.entries(terms).reduce(
    (result, [term, hint]) => result.replace(term, `${term} (${hint})`),
    text
  );

const paragraphMarkdown = (
  paragraph: IntroductionParagraph,
  terms?: Record<string, string>
): string => {
  if (typeof paragraph === 'string') return termMarkdown(paragraph, terms);

  if ('list' in paragraph) {
    return list(
      paragraph.list.map((item) => {
        const text = (paragraph.links ?? []).reduce(
          (result, { label, href }) => result.replace(label, link(label, href)),
          termMarkdown(item, terms)
        );
        const lead = paragraph.leads?.find((label) => text.startsWith(label));

        return lead ? `**${lead}**${text.slice(lead.length)}` : text;
      })
    );
  }

  return [
    `> ${paragraph.quote}`,
    ...(paragraph.author ? [`>`, `> – ${paragraph.author}`] : [])
  ].join('\n');
};

const principlesMarkdown = (locale: Locale) =>
  `### ${LABELS[locale].principles}\n\n${getDesignPrinciples(locale)
    .map(
      ({ title, description }, index) =>
        `${index + 1}. **${title}** — ${description}`
    )
    .join('\n')}`;

const aboutMeMarkdown = (locale: Locale) =>
  `### ${LABELS[locale].aboutMe}\n\n${getAboutMe(locale)
    .map((paragraph) => paragraphMarkdown(paragraph))
    .join('\n\n')}`;

const introductionSection = (locale: Locale): string[] => [
  `## ${LABELS[locale].introduction}`,
  ...getIntroductionStatements(locale).flatMap(
    ({ text, paragraphs, terms }, index) => [
      [
        `### ${text}`,
        ...(paragraphs ?? []).map((paragraph) =>
          paragraphMarkdown(paragraph, terms)
        )
      ].join('\n\n'),
      // Same order as the page: "About me" follows the hero statement, and the
      // principles follow the second statement.
      ...(index === 0 ? [aboutMeMarkdown(locale)] : []),
      ...(index === 1 ? [principlesMarkdown(locale)] : [])
    ]
  ),
  `### ${LABELS[locale].mainTools}\n\n${brandList(mainTools)}`,
  `### ${LABELS[locale].mainTechnologies}\n\n${brandList(mainTechnologies)}`,
  `### ${LABELS[locale].moreTools}`,
  ...groupedBrands(moreTools, locale),
  `### ${LABELS[locale].moreTechnologies}`,
  ...groupedBrands(moreTechnologies, locale)
];

const projectSection = (
  project: ReturnType<typeof getProjects>[number],
  locale: Locale
): string => {
  const meta = [
    project.timeframe,
    project.isActive ? LABELS[locale].ongoing : undefined
  ]
    .filter(Boolean)
    .join(' – ');

  return [
    `### ${project.title}`,
    meta,
    getParagraphsMarkdown(project.description),
    ...(['tools', 'technologies'] as const).map((key) =>
      project[key]?.length
        ? `${LABELS[locale][key]}: ${project[key].map(({ name }) => name).join(', ')}`
        : undefined
    ),
    project.responsibilities?.length
      ? `${LABELS[locale].fields}:\n\n${list(project.responsibilities.map(getResponsibilityMarkdown))}`
      : undefined,
    project.url
      ? link(viewProject(locale, project.title), project.url)
      : undefined,
    getParagraphsMarkdown(project.notes)
  ]
    .filter(Boolean)
    .join('\n\n');
};

const selectedWorksSection = (locale: Locale): string[] => {
  const projects = getProjects(locale);
  const hero = projects.find((project) => project.title === HERO_PROJECT_TITLE);
  const others = projects.filter(
    (project) => project.title !== HERO_PROJECT_TITLE
  );

  return [
    `## ${LABELS[locale].selectedWorks}`,
    `> ${getProjectsHeroBlockquote(locale)}`,
    ...[...(hero ? [hero] : []), ...others].map((project) =>
      projectSection(project, locale)
    )
  ];
};

export function buildAgentViewMarkdown(locale: Locale): string {
  const profileLinks = socials.filter((social) =>
    PROFILE_LINK_NAMES.includes(social.name)
  );

  const blocks = [
    `# ${headerIdentity.name}, ${headerIdentity.role}`,
    link(LABELS[locale].back, locale === 'de' ? '/' : `/${locale}`),
    brandList(profileLinks),
    ...introductionSection(locale),
    ...selectedWorksSection(locale),
    `## ${LABELS[locale].certifications}`,
    brandList(
      footerCertifications.map(({ name, href }) => ({ name, href }) as Brand)
    )
  ];

  return `${blocks.join('\n\n')}\n`;
}

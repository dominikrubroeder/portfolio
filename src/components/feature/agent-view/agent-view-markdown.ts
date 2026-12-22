import type { Brand } from '@/components/feature/brand';
import { getDesignPrinciples } from '@/components/feature/design-principles';
import { footerCertifications } from '@/components/feature/footer';
import { headerIdentity } from '@/components/feature/header';
import {
  getAboutMe,
  getIntroductionStatements
} from '@/components/feature/introduction';
import type {
  IntroductionLink,
  IntroductionParagraph
} from '@/components/feature/introduction';
import {
  getProjectsHeroBlockquote,
  getParagraphsMarkdown,
  getResponsibilityMarkdown,
  projects
} from '@/components/feature/selected-works';
import { getSkills } from '@/components/feature/skills';
import { socials } from '@/components/feature/socials';
import {
  mainTechnologies,
  moreTechnologies
} from '@/components/feature/technologies';
import { mainTools, moreTools } from '@/components/feature/tools';

import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';

const PROFILE_LINK_NAMES = ['GitHub', 'LinkedIn'];

const LABELS = {
  back: 'Back to the site',
  introduction: 'Introduction',
  aboutMe: 'About me',
  skills: 'Custom skills',
  principles: 'Principles',
  mainTools: 'Main tools',
  mainTechnologies: 'Main technologies',
  moreTools: 'More tools',
  moreTechnologies: 'More technologies',
  ongoing: 'Present',
  tools: 'Tools',
  resources: 'Research & Guidelines',
  technologies: 'Technologies',
  fields: 'Fields',
  selectedWorks: 'Selected works',
  customerProjects: 'Customer projects',
  personalProjects: 'Personal projects',
  certifications: 'Certifications'
};

const absolute = (href: string) =>
  href.startsWith('/') ? `${ROUTING_PUBLIC_DOMAIN}${href}` : href;

const link = (label: string, href: string) => `[${label}](${absolute(href)})`;

const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');

const brandList = (brands: Brand[]) =>
  list(brands.map((brand) => link(brand.name, brand.href)));

const groupedBrands = (
  groups: { group: string; children: Brand[] }[]
): string[] =>
  groups
    .toSorted((a, b) => a.group.localeCompare(b.group, 'en'))
    .map(
      ({ group, children }) =>
        `#### ${group}

${brandList(children.toSorted((a, b) => a.name.localeCompare(b.name)))}`
    );

// A marked term keeps its tooltip text in the markdown: "term (hint)".
const termMarkdown = (text: string, terms: Record<string, string> = {}) =>
  Object.entries(terms).reduce(
    (result, [term, hint]) => result.replace(term, `${term} (${hint})`),
    text
  );

// The first occurrence of each link label becomes a markdown link.
const linkedMarkdown = (text: string, links: IntroductionLink[] = []) =>
  links.reduce(
    (result, { label, href }) => result.replace(label, link(label, href)),
    text
  );

const paragraphMarkdown = (
  paragraph: IntroductionParagraph,
  terms?: Record<string, string>
): string => {
  if (typeof paragraph === 'string') return termMarkdown(paragraph, terms);

  if ('text' in paragraph)
    return linkedMarkdown(termMarkdown(paragraph.text, terms), paragraph.links);

  if ('list' in paragraph) {
    return list(
      paragraph.list.map((item) => {
        const text = linkedMarkdown(termMarkdown(item, terms), paragraph.links);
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

const principlesMarkdown = () =>
  `### ${LABELS.principles}\n\n${getDesignPrinciples()
    .map(
      ({ title, description }, index) =>
        `${index + 1}. **${title}** — ${description}`
    )
    .join('\n')}`;

const aboutMeMarkdown = () =>
  `### ${LABELS.aboutMe}\n\n${getAboutMe()
    .map((paragraph) => paragraphMarkdown(paragraph))
    .join('\n\n')}`;

const skillsMarkdown = () =>
  `#### ${LABELS.skills}\n\n${list(
    getSkills().map(
      ({ name, description, href }) =>
        `${href ? link(name, href) : name}: ${description}`
    )
  )}`;

const introductionSection = (): string[] => [
  `## ${LABELS.introduction}`,
  ...getIntroductionStatements().flatMap(
    ({ text, paragraphs, usp, terms }, index) => [
      [
        `### ${text}`,
        ...[...(paragraphs ?? []), ...(usp ?? [])].map((paragraph) =>
          paragraphMarkdown(paragraph, terms)
        )
      ].join('\n\n'),
      // Same order as the page: "About me" follows the hero statement, and the principles follow the second statement.
      ...(index === 0 ? [aboutMeMarkdown()] : []),
      ...(index === 1 ? [principlesMarkdown()] : [])
    ]
  ),
  `### ${LABELS.mainTools}\n\n${brandList(mainTools)}`,
  `### ${LABELS.mainTechnologies}\n\n${brandList(mainTechnologies)}`,
  `### ${LABELS.moreTools}`,
  ...groupedBrands(moreTools),
  `### ${LABELS.moreTechnologies}`,
  ...groupedBrands(moreTechnologies)
];

const projectSection = (project: (typeof projects)[number]): string => {
  const meta = [
    project.timeframe,
    project.isActive ? LABELS.ongoing : undefined
  ]
    .filter(Boolean)
    .join(' – ');

  return [
    `#### ${project.title}`,
    meta,
    getParagraphsMarkdown(project.description),
    ...(['tools', 'resources', 'technologies'] as const).map((key) =>
      project[key]?.length
        ? `${LABELS[key]}: ${project[key].map(({ name }) => name).join(', ')}`
        : undefined
    ),
    project.responsibilities?.length
      ? `${LABELS.fields}:\n\n${list(project.responsibilities.map(getResponsibilityMarkdown))}`
      : undefined,
    project.url ? link(`View ${project.title}`, project.url) : undefined,
    getParagraphsMarkdown(project.notes)
  ]
    .filter(Boolean)
    .join('\n\n');
};

const selectedWorksSection = (): string[] => [
  `## ${LABELS.selectedWorks}`,
  `> ${getProjectsHeroBlockquote().join('\n>\n> ')}`,
  `### ${LABELS.customerProjects}`,
  ...projects.map(projectSection),
  `### ${LABELS.personalProjects}`,
  skillsMarkdown()
];

export function buildAgentViewMarkdown(): string {
  const profileLinks = socials.filter((social) =>
    PROFILE_LINK_NAMES.includes(social.name)
  );

  const blocks = [
    `# ${headerIdentity.name}, ${headerIdentity.role}`,
    link(LABELS.back, '/'),
    brandList(profileLinks),
    ...introductionSection(),
    ...selectedWorksSection(),
    `## ${LABELS.certifications}`,
    brandList(
      footerCertifications.map(({ name, href }) => ({ name, href }) as Brand)
    )
  ];

  return `${blocks.join('\n\n')}\n`;
}

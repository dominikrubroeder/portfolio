import { getDesignPrincipleHint } from '@/components/feature/design-principles';

/** A link inside list copy: the first occurrence of `label` becomes an external link. */
export type IntroductionLink = { label: string; href: string };

/** A body paragraph (plain string), a blockquote with an optional author, or a bullet list. A list item that starts with one of `leads` shows it bold. */
export type IntroductionParagraph =
  | string
  | { text: string; bold?: string[] }
  | { quote: string; author?: string; authorHref?: string; bold?: string[] }
  | { list: string[]; leads?: string[]; links?: IntroductionLink[] };

export type IntroductionStatement = {
  text: string;
  /** Optional body copy shown under the statement; entries may be blockquotes. */
  paragraphs?: IntroductionParagraph[];
  /** Words in the paragraphs that get a dotted underline and a tooltip; the first match is marked. */
  terms?: Record<string, string>;
};

export const getIntroductionStatements = (): IntroductionStatement[] => [
  {
    text: 'UX Engineer at mediawave, I build design systems and UX skills',
    paragraphs: [
      {
        quote:
          'Design Systems are a set of standards for managing design at scale, reducing redundancy and creating a shared language and visual consistency across channels.',
        author: 'NN/G',
        authorHref: 'https://www.nngroup.com/articles/design-systems-101/',
        bold: ['Design Systems']
      },
      {
        text: 'UX skills enhance UX professionals’ workflows by using the power and capabilities of AI efficiently and purposefully.',
        bold: ['UX skills']
      },
      'Through these methods, we ensure consistent, reliable and cohesive user experiences: product, marketing and content teams rely on the design system to create content-rich landing pages and commerce pages. UX specialists leverage UX skills to inspect and review user flows with agent support.',
      'Both are essential guardrails for powerful UX governance.'
    ]
  },
  {
    text: 'Design means care, curiosity, observation, intent and empathy'
  },
  {
    text: 'My fundamental design values are context-based, purposive and sustainable',
    terms: {
      'context-based': getDesignPrincipleHint('context'),
      purposive: getDesignPrincipleHint('purpose'),
      sustainable: getDesignPrincipleHint('sustainable')
    }
  }
];

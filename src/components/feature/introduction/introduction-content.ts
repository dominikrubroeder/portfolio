import { getDesignPrincipleHint } from '@/components/feature/design-principles';

/** A link inside paragraph or list copy: the first occurrence of `label` becomes an external link. */
export type IntroductionLink = { label: string; href: string };

/** A body paragraph (plain string), a blockquote with an optional author, or a bullet list. A list item that starts with one of `leads` shows it bold. */
export type IntroductionParagraph =
  | string
  | { text: string; bold?: string[]; links?: IntroductionLink[] }
  | { quote: string; author?: string; authorHref?: string; bold?: string[] }
  | { list: string[]; leads?: string[]; links?: IntroductionLink[] };

export type IntroductionStatement = {
  text: string;
  /** Optional body copy shown under the statement; entries may be blockquotes. */
  paragraphs?: IntroductionParagraph[];
  /** Optional closing copy, shown below the actions of the statement. */
  usp?: IntroductionParagraph[];
  /** Words in the paragraphs that get a dotted underline and a tooltip; the first match is marked. */
  terms?: Record<string, string>;
};

export const getIntroductionStatements = (): IntroductionStatement[] => [
  {
    text: 'I build meaningful, sustainable experiences',
    paragraphs: [
      {
        quote:
          'When all touchpoints work seamlessly and effortlessly together, there is an optimal result.'
      },
      {
        text: 'Design Systems are a set of standards for managing design at scale, reducing redundancy and creating a shared language and visual consistency across channels. – NN/G',
        bold: ['Design Systems'],
        links: [
          {
            label: 'NN/G',
            href: 'https://www.nngroup.com/articles/design-systems-101/'
          }
        ]
      },
      'Product, marketing and content teams rely on the design system to create content-rich landing pages and commerce pages.',
      {
        text: 'UX skills are reusable agentic workflows. UX specialists use them to apply UX principles, patterns and mental models consistently across the product with the help of AI.',
        bold: ['UX skills']
      },
      'Through these methods, we ensure reliable and cohesive user experiences, interfaces and form essential guardrails for powerful UX governance.'
    ],
    usp: [
      {
        text: 'USP: Next to my practical design knowledge, I have 6 years of experience working as a frontend engineer, so I see experience, system and product design from both perspectives.',
        bold: ['USP:']
      }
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

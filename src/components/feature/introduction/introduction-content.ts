import { getDesignPrincipleHint } from '@/components/feature/design-principles';

import type { Locale } from 'next-intl';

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

export const getIntroductionStatements = (
  locale: Locale
): IntroductionStatement[] =>
  locale === 'de'
    ? [
        {
          text: 'Design und Code sprechen dieselbe Sprache',
          paragraphs: [
            {
              quote:
                'Ich liebe es, UIs zu gestalten, mit ihren Mustern, Prinzipien und Systemen.'
            },
            'Und ich liebe Konzepte und Prototyping sehr. Neue Ideen oder Ansätze zwischendurch schnell zu testen, bringt mehr Kreativität ins Spiel und hält sie lebendig.',
            'Zusammen mit den Tools und Technologien von heute baue ich kontextbasierte, nachhaltige und zielorientierte Benutzeroberflächen.',
            'Die User Experience ist der führende Faktor dafür, wie gut eine UI vom Nutzer wahrgenommen, genutzt und in Erinnerung behalten wird. Sie entscheidet darüber, wie zufrieden Menschen mit (digitalen) Produkten und Services sind.'
          ],
          terms: {
            kontextbasierte: getDesignPrincipleHint('context', locale),
            nachhaltige: getDesignPrincipleHint('sustainable', locale),
            zielorientierte: getDesignPrincipleHint('purpose', locale)
          }
        },
        {
          text: 'UX ist ganzheitlich, führt und macht Freude',
          paragraphs: [
            {
              quote:
                'Wenn alle Touchpoints nahtlos und mühelos ineinandergreifen, entsteht ein optimales Ergebnis.'
            },
            'Die User Experience ist der entscheidende Faktor, wie Benutzeroberflächen wahrgenommen werden. Außerdem entscheidet sie, wie wir mit ihnen interagieren und wie zufrieden wir mit (digitalen) Produkten und Services sind.',
            'Zusammen mit den Tools und Technologien von heute gestalte ich zielorientierte, kontextbasierte und nachhaltige Benutzeroberflächen und Prozesse.'
          ],
          terms: {
            kontextbasierte: getDesignPrincipleHint('context', locale),
            nachhaltige: getDesignPrincipleHint('sustainable', locale),
            zielorientierte: getDesignPrincipleHint('purpose', locale)
          }
        },
        {
          text: 'Design bedeutet Sorgfalt, Neugier, Beobachtung, Absicht und Empathie'
        },
        {
          text: 'In der User Experience geht es um den reibungslosen, zufriedenstellenden und ganzheitlichen Blick vor, während und nach der Interaktion mit einem Produkt oder Service'
        }
      ]
    : [
        {
          text: 'UX Engineer at mediawave, I build design systems and UX skills',
          paragraphs: [
            {
              quote:
                'Design Systems are a set of standards for managing design at scale, reducing redundancy and creating a shared language and visual consistency across channels.',
              author: 'NN/G',
              authorHref:
                'https://www.nngroup.com/articles/design-systems-101/',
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
            'context-based': getDesignPrincipleHint('context', locale),
            purposive: getDesignPrincipleHint('purpose', locale),
            sustainable: getDesignPrincipleHint('sustainable', locale)
          }
        }
      ];

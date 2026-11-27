import { getDesignPrincipleHint } from '@/components/feature/design-principles';

import type { Locale } from 'next-intl';

/** A body paragraph (plain string) or a blockquote with an optional author. */
export type IntroductionParagraph = string | { quote: string; author?: string };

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
          text: 'Aus Absicht folgt Wirkung',
          paragraphs: [
            {
              quote:
                'Wenn alle Touchpoints nahtlos und mühelos ineinandergreifen, entsteht ein optimales Ergebnis.'
            },
            'Die User Experience ist der entscheidende Faktor, wie positiv eine Benutzeroberfläche wahrgenommen wird. Außerdem entscheidet sie, wie positiv wir damit interagieren und wie zufrieden wir mit (digitalen) Produkten und Services sind.',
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
          text: 'In der User Experience geht es darum, den ganzheitlichen Blick vor, während und nach der Interaktion mit einem Produkt oder Service sicherzustellen'
        }
      ]
    : [
        {
          text: 'Target the intent to get the impact',
          paragraphs: [
            {
              quote:
                'When all touchpoints work effortlessly and seamlessly together, there is an optimal result.'
            },
            'The user experience is the decisive factor in how positively a user interface is perceived. It also decides how positively we interact with it and how satisfied we are with (digital) products and services.',
            "Together with today's tools and technologies I design purposive, context-based and sustainable user interfaces and processes."
          ],
          terms: {
            'context-based': getDesignPrincipleHint('context', locale),
            sustainable: getDesignPrincipleHint('sustainable', locale),
            purposive: getDesignPrincipleHint('purpose', locale)
          }
        },
        {
          text: 'Design is about care, curiosity, observation, intent and empathy'
        },
        {
          text: 'The user experience is about ensuring a holistic view before, during and after the interaction with a product or service'
        }
      ];

import type { IntroductionParagraph } from './introduction-content';
import type { Locale } from 'next-intl';

const DESIGN_MD_LINK = {
  label: 'DESIGN.md',
  href: 'https://github.com/dominikrubroeder/portfolio/blob/production/DESIGN.md'
};

const UX_PRINCIPLES_HREF =
  'https://github.com/dominikrubroeder/portfolio/blob/production/UX_PRINCIPLES.md';

/** The "About me" copy of the home page: the greeting, then plain paragraphs and a bullet list. */
export const getAboutMe = (locale: Locale): IntroductionParagraph[] =>
  locale === 'de'
    ? [
        'Hey, ich bin Dominik, 29 Jahre alt und komme aus Wolfratshausen, Bayern.',
        'Designsysteme leben nicht nur entweder im Design-Tool oder im Code, sondern in beidem. Deshalb bin ich früh eingestiegen und habe 2017 begonnen, Frontend Engineering zu lernen, neben dem Studium Mediendesign ab 2019, um die gesamte Pipeline der Benutzeroberfläche zu verstehen. Mein Hauptfach im Studium waren User Experience und Interaction Design.',
        'Meine Designausbildung begann 2016. Design ist überall, wo man hinschaut: Dinge sind (im besten Fall) aus einem Grund gestaltet. Ob im Bus, in der Bahn, bei alltäglichen Dingen, bis hin zu hoch spezialisiertem technischem Equipment, wie für das Bergsteigen oder das Tiefseetauchen — Gestalten heißt, in den Ist-Zustand einzugreifen und Dinge so zu verändern, dass sie uns unterstützend oder leitend zur Seite stehen bei den Dingen, die uns etwas bedeuten und uns begeistern.',
        'Dieselbe Denkweise gilt also für die digitalen Produkte, die wir schaffen. Benutzeroberflächen und ihre Erlebnisse müssen mit Absicht und Zweck gestaltet werden, passend zu den Anforderungen des Ziels. Warum sollten wir es sonst tun?',
        'Meine aktuellen Schwerpunkte sind:',
        {
          list: [
            'Skills erstellen: wie sie uns in der täglichen Arbeit helfen, wir mühsame Arbeit an Agenten abgeben, ihre Kraft nutzen und trotzdem die Qualität in einer schnelllebigen Branche halten',
            'Agentic UX Design: Wie DESIGN.md-Dateien uns ermöglichen, Designsysteme und Verhaltensmuster für Menschen und Agenten zu dokumentieren und aufzubauen',
            'Interaction & Workflow Design: Den Einsatz von Agenten und die Interaktion mit den Nutzern erkunden — was angezeigt wird und welche Informationen wirklich wichtig sind. Das bedeutet gute Nutzerführung, klares Layout und klare Aktionselemente sowie passendes Feedback und die Darstellung des Reasonings'
          ],
          leads: [
            'Skills erstellen:',
            'Agentic UX Design:',
            'Interaction & Workflow Design:'
          ],
          links: [
            DESIGN_MD_LINK,
            { label: 'Verhaltensmuster', href: UX_PRINCIPLES_HREF }
          ]
        }
      ]
    : [
        'In 2016, I started my design training at a small, local digital agency, Loy GmbH.',
        'In 2019, I studied Media Design at IU International University in Munich.',
        'Then, in 2021, I joined mediawave commerce GmbH to deepen my existing design and engineering knowledge, with a focus on user experience – following my study major.',
        'In my spare time, I like to hike, do sports, and spend time with my family.'
      ];

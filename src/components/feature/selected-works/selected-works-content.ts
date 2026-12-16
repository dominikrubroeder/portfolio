import type { Locale } from 'next-intl';

export const HERO_PROJECT_TITLE = 'AI Cockpit';

export const getProjectsHeroBlockquote = (locale: Locale) => [
  locale === 'de'
    ? 'Mein Fokus ist die Absicht und Nutzerführung des Produkts oder Services. Was soll erreicht werden? Was ist das Ziel? Warum? Wenn das klar ist, muss dieses Wissen in den passenden Prozess, den Flow übersetzt und in der Benutzeroberfläche widergespiegelt werden.'
    : 'My focus is the intent and user guidance of the product or service. What should be achieved? What is the goal? Why? Once that is clear, this knowledge needs to be translated into the right process, user flow and reflected in the user interface.'
];

// The sentence of the hero blockquote shown as a blockquote on /selected-works.
export const getProjectsHeroHighlight = (locale: Locale) =>
  getProjectsHeroBlockquote(locale)[0];

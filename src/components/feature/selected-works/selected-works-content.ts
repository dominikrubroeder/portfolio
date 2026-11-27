import type { Locale } from 'next-intl';

export const HERO_PROJECT_TITLE = 'Value Booster';

export const getProjectsHeroBlockquote = (locale: Locale) => [
  locale === 'de'
    ? 'Mein Fokus ist die Absicht und Nutzerführung der App. Was soll erreicht werden? Warum? Wenn das klar ist, muss dieses Wissen in die passenden Prozesse, Flows und in die gesamte Benutzeroberfläche übersetzt und widergespiegelt werden.'
    : 'My focus is the intent and user guidance of the app. What should be achieved? Why? Once that is clear, this knowledge needs to be translated into and reflected in the right processes, user flows and the UI as a whole.'
];

// The sentence of the hero blockquote shown as a blockquote on /selected-works.
export const getProjectsHeroHighlight = (locale: Locale) =>
  getProjectsHeroBlockquote(locale)[0];

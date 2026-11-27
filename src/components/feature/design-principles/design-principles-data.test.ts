import { describe, expect, it } from 'vitest';

import {
  getDesignPrinciple,
  getDesignPrincipleHint,
  getDesignPrincipleText,
  getDesignPrinciples,
  toDesignPrincipleApi
} from './design-principles-data';

describe('getDesignPrinciples', () => {
  it.each(['de', 'en'] as const)(
    'lists the seven core principles with unique ids (%s)',
    (locale) => {
      const principles = getDesignPrinciples(locale);

      expect(principles).toHaveLength(7);
      expect(new Set(principles.map(({ id }) => id)).size).toBe(7);
    }
  );

  it('keeps the same ids and hints in every language', () => {
    const [de, en] = [getDesignPrinciples('de'), getDesignPrinciples('en')];

    expect(de.map(({ id }) => id)).toEqual(en.map(({ id }) => id));
    expect(de.map(({ hint }) => Boolean(hint))).toEqual(
      en.map(({ hint }) => Boolean(hint))
    );
  });

  it('starts every English title with "Design"', () => {
    getDesignPrinciples('en').forEach(({ title }) =>
      expect(title).toMatch(/^Design /)
    );
  });

  it('joins title and description with a dash', () => {
    expect(getDesignPrincipleText(getDesignPrinciple('context', 'en'))).toBe(
      'Design in context — of the people, of the environment, of the brand'
    );
    expect(getDesignPrincipleText(getDesignPrinciple('context', 'de'))).toBe(
      'Gestalte im Kontext — der Nutzer, der Umgebung, der Marke'
    );
  });

  it('falls back to the full text when a principle has no hint', () => {
    expect(getDesignPrincipleHint('system', 'en')).toBe(
      getDesignPrincipleText(getDesignPrinciple('system', 'en'))
    );
    expect(getDesignPrincipleHint('context', 'en')).toContain('which brand');
  });

  it('leaves the hint out of the API shape', () => {
    expect(toDesignPrincipleApi(getDesignPrinciple('context', 'en'))).toEqual({
      id: 'context',
      title: 'Design in context',
      description: 'of the people, of the environment, of the brand'
    });
  });
});

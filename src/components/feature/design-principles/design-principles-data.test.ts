import { describe, expect, it } from 'vitest';

import {
  getDesignPrinciple,
  getDesignPrincipleHint,
  getDesignPrincipleText,
  getDesignPrinciples,
  toDesignPrincipleApi
} from './design-principles-data';

describe('getDesignPrinciples', () => {
  it('lists the seven core principles with unique ids', () => {
    const principles = getDesignPrinciples();

    expect(principles).toHaveLength(7);
    expect(new Set(principles.map(({ id }) => id)).size).toBe(7);
  });

  it('starts every title with "Design"', () => {
    getDesignPrinciples().forEach(({ title }) =>
      expect(title).toMatch(/^Design /)
    );
  });

  it('joins title and description with a dash', () => {
    const principle = getDesignPrinciple('purpose');

    expect(getDesignPrincipleText(principle)).toBe(
      'Design purposive — serve a clear goal, action or specific intent'
    );
  });

  it('falls back to the full text when a principle has no hint', () => {
    expect(getDesignPrincipleHint('system')).toBe(
      getDesignPrincipleText(getDesignPrinciple('system'))
    );
    expect(getDesignPrincipleHint('context')).toContain('which brand');
  });

  it('leaves the hint out of the API shape', () => {
    expect(
      toDesignPrincipleApi(getDesignPrinciple('context'))
    ).not.toHaveProperty('hint');
  });
});

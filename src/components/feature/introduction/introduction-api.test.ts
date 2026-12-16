import { describe, expect, it } from 'vitest';

import {
  getDesignPrinciples,
  toDesignPrincipleApi
} from '@/components/feature/design-principles';

import { getAboutMe } from './introduction-about-me';
import { buildIntroductionApi } from './introduction-api';
import { getIntroductionStatements } from './introduction-content';

const api = buildIntroductionApi('en');

describe('buildIntroductionApi', () => {
  it('carries the page copy unchanged', () => {
    expect(api.statements).toEqual(getIntroductionStatements('en'));
    expect(api.aboutMe).toEqual(getAboutMe('en'));
    expect(api.principles).toEqual(
      getDesignPrinciples('en').map(toDesignPrincipleApi)
    );
  });

  it('returns the German copy for the default locale', () => {
    const de = buildIntroductionApi('de');

    expect(de.statements).toEqual(getIntroductionStatements('de'));
    expect(de.statements[0].text).not.toBe(api.statements[0].text);
    expect(de.statements).toHaveLength(api.statements.length);
  });

  it('lists main and grouped tools and technologies', () => {
    expect(api.tools.main.length).toBeGreaterThan(0);
    expect(api.tools.groups.length).toBeGreaterThan(0);
    expect(api.technologies.main.length).toBeGreaterThan(0);
    expect(api.technologies.groups.length).toBeGreaterThan(0);
  });

  it('does not repeat main brands in the groups', () => {
    [api.tools, api.technologies].forEach(({ main, groups }) => {
      const grouped = groups.flatMap(({ items }) => items.map((i) => i.name));

      main.forEach(({ name }) => expect(grouped).not.toContain(name));
    });
  });

  it('serializes to JSON without React nodes', () => {
    const json = JSON.stringify(api);

    expect(json).not.toContain('$$typeof');
    expect(JSON.parse(json)).toEqual(JSON.parse(JSON.stringify(api)));
  });
});

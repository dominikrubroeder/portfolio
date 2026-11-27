import { describe, expect, it } from 'vitest';

import { projects } from './selected-works-data';
import { translations } from './selected-works-translations';

const COPY_FIELDS = [
  'description',
  'timeframe',
  'responsibilities',
  'notes'
] as const;

describe('project translations', () => {
  const german = translations.de ?? {};

  it('has a German entry for every project and no unknown title', () => {
    expect(Object.keys(german).sort()).toEqual(
      projects.map((project) => project.title).sort()
    );
  });

  it('translates every copy field a project has', () => {
    const missing = projects.flatMap((project) =>
      COPY_FIELDS.filter((field) => {
        // A timeframe of years only reads the same in every language.
        if (field === 'timeframe' && !/[a-z]/i.test(project.timeframe ?? ''))
          return false;

        return project[field] && !german[project.title]?.[field];
      }).map((field) => `${project.title}.${field}`)
    );

    expect(missing).toEqual([]);
  });
});

import { describe, expect, it, vi } from 'vitest';

import { buildSelectedWorksApi } from './selected-works-api';
import { projects } from './selected-works-data';

import type { Project } from './selected-works-types';

// Vitest resolves an image import to a URL string, Next.js to `{ src, … }`.
vi.mock('./selected-works-data', async (importOriginal) => {
  const original = await importOriginal<{ projects: Project[] }>();

  return {
    projects: original.projects.map((project) => ({
      ...project,
      previewImage: project.previewImage && {
        src: String(project.previewImage),
        width: 1,
        height: 1
      }
    }))
  };
});

const api = buildSelectedWorksApi();

describe('buildSelectedWorksApi', () => {
  it('lists every project in data order', () => {
    expect(api.projects.map(({ title }) => title)).toEqual(
      projects.map(({ title }) => title)
    );
  });

  it('turns preview images into absolute URLs', () => {
    api.projects.forEach((project) => {
      if ('previewImage' in project) {
        expect(project.previewImage).toMatch(/^https?:\/\//);
      }
    });
  });

  it('serializes to JSON without React nodes', () => {
    expect(JSON.stringify(api)).not.toContain('$$typeof');
  });
});

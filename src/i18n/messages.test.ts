import { describe, expect, it } from 'vitest';

import de from '@/messages/de.json';
import en from '@/messages/en.json';

// Key paths of a messages object, arrays counted by length ("Intro.phrases[7]").
const paths = (value: unknown, prefix = ''): string[] =>
  Array.isArray(value)
    ? [`${prefix}[${value.length}]`]
    : value && typeof value === 'object'
      ? Object.entries(value).flatMap(([key, child]) =>
          paths(child, prefix ? `${prefix}.${key}` : key)
        )
      : [prefix];

describe('messages', () => {
  it('has the same keys in German and English', () => {
    expect(paths(en)).toEqual(paths(de));
  });

  it('has no empty text', () => {
    const empty = (value: unknown): boolean =>
      typeof value === 'string'
        ? value.trim() === ''
        : value && typeof value === 'object'
          ? Object.values(value).some(empty)
          : false;

    expect(empty(de)).toBe(false);
    expect(empty(en)).toBe(false);
  });
});

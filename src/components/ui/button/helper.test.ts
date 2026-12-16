import { describe, expect, it } from 'vitest';

import { getLinkKind } from './helper';

describe('getLinkKind', () => {
  it.each([
    ['mailto:a@example.com', 'mail'],
    ['tel:+49123', 'phone'],
    ['https://www.intel.com', 'external'],
    ['https://example.com/hotel?mailto=1', 'external'],
    ['http://example.com', 'external'],
    ['/resume.pdf', 'external'],
    ['/resume.pdf?v=2', 'external'],
    ['/hotel', 'internal'],
    ['/https-guide', 'internal'],
    ['/about.pdfs', 'internal']
  ])('reads %s as %s', (href, kind) => {
    expect(getLinkKind(href)).toBe(kind);
  });

  it('has no kind without an href', () => {
    expect(getLinkKind(undefined)).toBeUndefined();
  });
});

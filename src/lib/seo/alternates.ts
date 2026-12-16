import type { Metadata } from 'next';

export type Page = '/' | '/selected-works';

/** Canonical URL of a page; relative to `metadataBase`. */
export const pageAlternates = (href: Page): Metadata['alternates'] => ({
  canonical: href
});

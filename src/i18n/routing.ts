import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  // All supported locales. German is first: it is the source language.
  locales: ['de', 'en'],
  // German has no URL prefix (`/`, `/ausgewaehlte-projekte`); English lives under `/en`.
  defaultLocale: 'de',
  // Keeps existing URLs: only non-default locales get a prefix.
  localePrefix: 'as-needed',
  // The pages set `hreflang` in their `<head>` (`pageAlternates`, public domain).
  // A second `Link` header from the proxy would name the requested host instead.
  alternateLinks: false,
  // Keys are the internal paths (the `app` folders and every `href` in code);
  // values are the URL a visitor sees. The proxy redirects an old URL to it.
  pathnames: {
    '/': '/',
    '/selected-works': {
      de: '/ausgewaehlte-projekte',
      en: '/selected-works'
    }
  }
});

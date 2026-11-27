import { hasLocale } from 'next-intl';

import { routing } from '@/i18n/routing';

import type { Locale } from 'next-intl';

/** A supported locale, or the default one for anything else (route handlers, query values). */
export const resolveLocale = (value: string | null | undefined): Locale =>
  hasLocale(routing.locales, value) ? value : routing.defaultLocale;

/** Reads `?locale=de|en` from a request URL. */
export const getRequestLocale = (request: Request): Locale =>
  resolveLocale(new URL(request.url).searchParams.get('locale'));

import { notFound } from 'next/navigation';
import * as rootParams from 'next/root-params';

import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';

import { routing } from '@/i18n/routing';

export default getRequestConfig(async ({ locale }) => {
  // No override given: read the matched locale from the `[locale]` root param.
  if (!locale) {
    const paramValue = await rootParams.locale();

    if (!hasLocale(routing.locales, paramValue)) notFound();

    locale = paramValue;
  }

  return {
    locale,
    messages: (await import(`@/messages/${locale}.json`)).default
  };
});

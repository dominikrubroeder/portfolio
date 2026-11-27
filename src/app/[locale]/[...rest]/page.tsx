import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { getTranslations } from 'next-intl/server';

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('NotFound');

  return { title: t('title') };
}

/** Catches every unknown path, so the localized `not-found` renders inside the layout. */
export default function UnknownPage() {
  notFound();
}

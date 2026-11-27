import type { Metadata } from 'next';

import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { PageTemplate } from '@/components/ui/page-template';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('NotFound');

  return { title: t('title') };
}

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <PageTemplate h1={t('title')} heroDescription={<p>{t('description')}</p>}>
      <Container as="section">
        <Button href="/">{t('back')}</Button>
      </Container>
    </PageTemplate>
  );
}

'use client';

import { useTranslations } from 'next-intl';

import { BrandDrawer } from '@/components/feature/brand-drawer';

const loadList = () => import('./technologies-drawer-list');

export function DrawerTechnologies() {
  const t = useTranslations('Technologies');

  return (
    <BrandDrawer
      title={t('title')}
      description={t('description')}
      openLabel={t('open')}
      closeLabel={t('close')}
      loadList={loadList}
    />
  );
}

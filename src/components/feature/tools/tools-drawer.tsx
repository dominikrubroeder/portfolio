'use client';

import { useTranslations } from 'next-intl';

import { BrandDrawer } from '@/components/feature/brand-drawer';

const loadList = () => import('./tools-drawer-list');

export function DrawerTools() {
  const t = useTranslations('Tools');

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

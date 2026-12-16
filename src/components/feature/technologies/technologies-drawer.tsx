'use client';

import { BrandDrawer } from '@/components/feature/brand-drawer';

const loadList = () => import('./technologies-drawer-list');

export function DrawerTechnologies() {
  return (
    <BrandDrawer
      title="More technologies"
      description="More technologies I've worked with during the last years"
      openLabel="Open more technologies"
      closeLabel="Close technologies"
      loadList={loadList}
    />
  );
}

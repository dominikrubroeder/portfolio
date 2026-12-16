'use client';

import { BrandDrawer } from '@/components/feature/brand-drawer';

const loadList = () => import('./tools-drawer-list');

export function DrawerTools() {
  return (
    <BrandDrawer
      title="More tools"
      description="More tools I've worked with during the last years"
      openLabel="Open more tools"
      closeLabel="Close tools"
      loadList={loadList}
    />
  );
}

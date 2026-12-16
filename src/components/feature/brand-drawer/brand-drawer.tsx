'use client';

import { useState } from 'react';
import type { ComponentType } from 'react';

import { MinusIcon, PlusIcon } from '@heroicons/react/16/solid';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from '@/components/ui/drawer';

// Plus button and drawer of a brand list on the home page. The list, with its
// data and logos, is a chunk of its own: it loads when the visitor reaches for
// the button (hover, focus, press) or opens the drawer, so the first page load
// carries neither the code nor the markup.
// It has a folder of its own: imported through the `brand` barrel, this client
// module would pull every logo into the first load.
export function BrandDrawer({
  title,
  description,
  openLabel,
  closeLabel,
  loadList
}: {
  title: string;
  description: string;
  openLabel: string;
  closeLabel: string;
  loadList: () => Promise<{ default: ComponentType }>;
}) {
  const t = useTranslations('Brand');
  const [list, setList] = useState<{ List: ComponentType } | 'error' | null>(
    null
  );
  const isLoaded = list !== null && list !== 'error';

  // `import()` caches the chunk, so asking again costs nothing; after a failure
  // the next attempt tries again.
  const load = () => {
    if (isLoaded) return;

    loadList().then(
      (module) => setList({ List: module.default }),
      () => setList('error')
    );
  };

  return (
    <Drawer showSwipeHandle onOpenChange={(open) => open && load()}>
      <DrawerTrigger
        render={
          <Button
            variant="ghost-foreground"
            iconOnly
            label={openLabel}
            onPointerEnter={load}
            onPointerDown={load}
            onFocus={load}
          >
            <PlusIcon />
          </Button>
        }
      />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription className="sr-only">
            {description}
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          {isLoaded ? (
            <list.List />
          ) : (
            <p role="status">
              {list === 'error' ? t('listError') : t('listLoading')}
            </p>
          )}
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose
            className="h-11 w-full"
            render={
              <Button variant="text-muted" iconOnly label={closeLabel}>
                <MinusIcon />
              </Button>
            }
          />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

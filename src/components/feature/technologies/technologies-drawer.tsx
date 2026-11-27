'use client';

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

import { BrandGroupList } from '@/components/feature/brand';
import { moreTechnologies } from '@/components/feature/technologies';

export function DrawerTechnologies({
  drawerTriggerLabel
}: {
  drawerTriggerLabel?: string;
}) {
  const t = useTranslations('Technologies');

  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger
        render={
          <Button
            variant="ghost-foreground"
            iconOnly={!drawerTriggerLabel}
            label={t('open')}
          >
            {drawerTriggerLabel || <PlusIcon />}
          </Button>
        }
      />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t('title')}</DrawerTitle>
          <DrawerDescription className="sr-only">
            {t('description')}
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <BrandGroupList groups={moreTechnologies} />
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose
            className="h-11 w-full"
            render={
              <Button variant="text-muted" iconOnly label={t('close')}>
                <MinusIcon />
              </Button>
            }
          />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

'use client';

import { useEffect } from 'react';
import type { ReactNode } from 'react';

import { MinusIcon } from '@heroicons/react/16/solid';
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
  DrawerTitle
} from '@/components/ui/drawer';

import { ThemeSettings } from './theme-settings';
import { ThemeSettingsAnnouncer } from './theme-settings-announcer';

export function ThemeDrawer({
  open,
  onOpenChange,
  finalFocus,
  onMounted,
  eventSetting
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The element that gets focus back when the drawer closes (the header trigger). */
  finalFocus: () => HTMLElement | null;
  /** Called once the closed drawer is on screen, so the caller can open it with a slide. */
  onMounted?: () => void;
  eventSetting?: ReactNode;
}) {
  const t = useTranslations('Theme');

  useEffect(() => {
    onMounted?.();
  }, [onMounted]);

  return (
    <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
      <DrawerContent finalFocus={finalFocus} keepMounted>
        <DrawerHeader>
          <DrawerTitle>{t('title')}</DrawerTitle>
          <DrawerDescription className="sr-only">
            {t('description')}
          </DrawerDescription>
        </DrawerHeader>

        <DrawerBody className="space-y-6">
          <ThemeSettings eventSetting={eventSetting} />
          <ThemeSettingsAnnouncer />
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

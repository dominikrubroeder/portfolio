'use client';

import { useTranslations } from 'next-intl';

import { Toggle } from '@/components/ui/toggle';

import { useThemeActions, useThemeSetting } from '@/components/feature/theme';

export function ThemeAnimationEnabledToggle() {
  const themeAnimationSettings = useThemeSetting('themeAnimationSettings');
  const { setThemeAnimationSettings } = useThemeActions();
  const t = useTranslations('Theme');

  return (
    <Toggle
      ariaLabel={t('labels.animations')}
      onClick={() =>
        setThemeAnimationSettings((prevState) => {
          return { ...prevState, isEnabled: !prevState.isEnabled };
        })
      }
      isEnabled={themeAnimationSettings.isEnabled}
    />
  );
}

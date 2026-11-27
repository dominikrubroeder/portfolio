'use client';

import { useTranslations } from 'next-intl';

import { Toggle } from '@/components/ui/toggle';

import {
  ThemeSettingOption,
  useThemeActions,
  useThemeSetting
} from '@/components/feature/theme';

/** The row in the theme settings that turns the winter scene (snow and Santa cap) off. */
export function ThemeWinterToggle() {
  const isEventWinterEnabled = useThemeSetting('isEventWinterEnabled');
  const { setIsEventWinterEnabled } = useThemeActions();
  const t = useTranslations('Theme');

  return (
    <ThemeSettingOption>
      <div className="text-foreground">{t('labels.winter')}</div>
      <Toggle
        ariaLabel={t('labels.winter')}
        isEnabled={isEventWinterEnabled}
        onClick={() => setIsEventWinterEnabled(!isEventWinterEnabled)}
      />
    </ThemeSettingOption>
  );
}

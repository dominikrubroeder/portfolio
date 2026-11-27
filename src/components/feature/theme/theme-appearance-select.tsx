'use client';

import { MoonIcon, SparklesIcon, SunIcon } from '@heroicons/react/24/solid';
import { useTranslations } from 'next-intl';

import { Select } from '@/components/ui/select';
import type { SelectOption } from '@/components/ui/select';

import { useThemeActions, useThemeSetting } from '@/components/feature/theme';
import type { ThemeAppearance } from '@/components/feature/theme';

const THEME_APPEARANCE_ICONS = {
  light: <SunIcon className="size-5" />,
  dark: <MoonIcon className="size-5" />,
  system: <SparklesIcon className="size-5" />
} as const;

export function ThemeAppearanceSelect() {
  const themeAppearance = useThemeSetting('themeAppearance');
  const { setThemeAppearance } = useThemeActions();
  const t = useTranslations('Theme');
  const options: SelectOption[] = (['light', 'dark', 'system'] as const).map(
    (key) => ({
      key,
      value: t(`appearances.${key}`),
      icon: THEME_APPEARANCE_ICONS[key]
    })
  );

  return (
    <Select
      trigger={{ variant: 'ghost-foreground' }}
      value={themeAppearance ?? 'system'}
      label={t('labels.appearance')}
      placeholder={t('placeholders.appearance')}
      options={options}
      onValueChange={(option) =>
        setThemeAppearance(option.key as ThemeAppearance)
      }
    />
  );
}

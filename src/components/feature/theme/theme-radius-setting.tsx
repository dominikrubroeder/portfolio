'use client';

import { useTranslations } from 'next-intl';

import { Select } from '@/components/ui/select';
import type { SelectOption } from '@/components/ui/select';

import {
  getThemeDefinition,
  useThemeActions,
  useThemeSetting
} from '@/components/feature/theme';
import type { ThemeRadius } from '@/components/feature/theme';

const THEME_RADIUS_KEYS = ['none', 'sm', 'md', 'lg'] as const;

export function ThemeRadiusSetting() {
  const theme = useThemeSetting('theme');
  const themeRadius = useThemeSetting('themeRadius');
  const defaultRadius = getThemeDefinition(theme.key).defaults.radius;
  const { setThemeRadius } = useThemeActions();
  const t = useTranslations('Theme');
  const options: SelectOption[] = THEME_RADIUS_KEYS.map((key) => ({
    key,
    value: t(`radii.${key}`)
  }));

  return (
    <Select
      trigger={{ variant: 'ghost-foreground' }}
      value={themeRadius}
      label={t('labels.radius')}
      placeholder={t('placeholders.radius')}
      options={options.map((option) => ({
        ...option,
        isDefault: option.key === defaultRadius
      }))}
      onValueChange={(option) => setThemeRadius(option.key as ThemeRadius)}
    />
  );
}

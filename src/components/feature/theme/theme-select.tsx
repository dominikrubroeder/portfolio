'use client';

import { useTranslations } from 'next-intl';

import { Select } from '@/components/ui/select';

import {
  THEME_OPTIONS,
  useThemeActions,
  useThemeSetting
} from '@/components/feature/theme';

export function ThemeSelect() {
  const theme = useThemeSetting('theme');
  const { setTheme } = useThemeActions();
  const t = useTranslations('Theme');

  // The store keeps the registry option; only the list shows the translated name.
  const options = THEME_OPTIONS.map(({ key }) => ({
    key,
    value: t(`themes.${key}`)
  }));

  return (
    <Select
      trigger={{ variant: 'contained-primary' }}
      value={theme.key}
      label={t('labels.theme')}
      placeholder={t('placeholders.theme')}
      options={options}
      onValueChange={({ key }) => {
        const option = THEME_OPTIONS.find((item) => item.key === key);

        if (option) setTheme(option);
      }}
    />
  );
}

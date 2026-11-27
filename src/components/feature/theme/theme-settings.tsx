import type { ReactNode } from 'react';

import { useTranslations } from 'next-intl';

import { ThemeAnimationEnabledToggle } from './theme-animation-enabled-toggle';
import { ThemeAppearanceSelect } from './theme-appearance-select';
import { ThemeColorSetting } from './theme-color-setting';
import { ThemeFontSizeSetting } from './theme-font-size-setting';
import { ThemeRadiusSetting } from './theme-radius-setting';
import { ThemeSelect } from './theme-select';
import { ThemeSettingOption } from './theme-setting-option';
import { ThemeSettingSection } from './theme-setting-section';

export function ThemeSettings({
  eventSetting
}: {
  /** The setting of a running event, passed in from the server: its switch is a server flag. */
  eventSetting?: ReactNode;
}) {
  const t = useTranslations('Theme');

  return (
    <>
      <ThemeSettingSection title={t('sections.base')}>
        <ThemeSettingOption>
          <div className="text-foreground">{t('labels.theme')}</div>
          <ThemeSelect />
        </ThemeSettingOption>

        <ThemeSettingOption>
          <div className="text-foreground">{t('labels.appearance')}</div>
          <ThemeAppearanceSelect />
        </ThemeSettingOption>

        <ThemeSettingOption>
          <div className="text-foreground">{t('labels.color')}</div>
          <ThemeColorSetting />
        </ThemeSettingOption>
      </ThemeSettingSection>

      <ThemeSettingSection title={t('sections.typography')}>
        <ThemeSettingOption>
          <div className="text-foreground">{t('labels.fontSize')}</div>
          <ThemeFontSizeSetting />
        </ThemeSettingOption>
      </ThemeSettingSection>

      <ThemeSettingSection title={t('sections.animation')}>
        <ThemeSettingOption>
          <div className="text-foreground">{t('labels.animations')}</div>
          <ThemeAnimationEnabledToggle />
        </ThemeSettingOption>

        {eventSetting}
      </ThemeSettingSection>

      <ThemeSettingSection title={t('sections.border')}>
        <ThemeSettingOption>
          <div className="text-foreground">{t('labels.radius')}</div>
          <ThemeRadiusSetting />
        </ThemeSettingOption>
      </ThemeSettingSection>
    </>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';

import { useTranslations } from 'next-intl';

import { useTheme } from '@/components/feature/theme';

/** Tells screen reader users what changed, because the result may be out of view behind the drawer. */
export function ThemeSettingsAnnouncer() {
  const {
    theme,
    themeAppearance,
    themeColor,
    themeFontSize,
    themeRadius,
    themeContainerWidth,
    themeAnimationSettings,
    isEventWinterEnabled
  } = useTheme();
  const t = useTranslations('Theme');
  const [message, setMessage] = useState('');
  const previous = useRef<Record<string, string> | null>(null);

  useEffect(() => {
    // `raw` decides whether a setting changed, `label` and `value` are what is read out.
    const entry = (label: string, value: string, raw: string) => ({
      label,
      value,
      raw
    });
    const current = {
      theme: entry(t('labels.theme'), t(`themes.${theme.key}`), theme.key),
      appearance: entry(
        t('labels.appearance'),
        t(`appearances.${themeAppearance ?? 'system'}`),
        String(themeAppearance)
      ),
      color: entry(
        t('labels.color'),
        t(`colorNames.${themeColor}`),
        String(themeColor)
      ),
      fontSize: entry(
        t('labels.fontSize'),
        t(`fontSizeNames.${themeFontSize}`),
        String(themeFontSize)
      ),
      radius: entry(
        t('labels.radius'),
        t(`radii.${themeRadius}`),
        String(themeRadius)
      ),
      containerWidth: entry(
        t('labels.containerWidth'),
        t(`containerWidths.${themeContainerWidth}`),
        String(themeContainerWidth)
      ),
      animations: entry(
        t('sections.animation'),
        themeAnimationSettings.isEnabled ? t('on') : t('off'),
        themeAnimationSettings.isEnabled ? 'on' : 'off'
      ),
      winter: entry(
        t('labels.winter'),
        isEventWinterEnabled ? t('on') : t('off'),
        isEventWinterEnabled ? 'on' : 'off'
      )
    };

    const before = previous.current;
    previous.current = Object.fromEntries(
      Object.entries(current).map(([key, { raw }]) => [key, raw])
    );

    if (!before) return;

    const changed = Object.entries(current).find(
      ([key, { raw }]) => raw !== before[key]
    );

    if (changed) setMessage(`${changed[1].label}: ${changed[1].value}`);
  }, [
    t,
    theme,
    themeAppearance,
    themeColor,
    themeFontSize,
    themeRadius,
    themeContainerWidth,
    themeAnimationSettings.isEnabled,
    isEventWinterEnabled
  ]);

  return (
    <div role="status" aria-live="polite" className="sr-only">
      {message}
    </div>
  );
}

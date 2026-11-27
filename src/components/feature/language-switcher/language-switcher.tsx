'use client';

import { useEffect, useRef } from 'react';

import { useLocale, useTranslations } from 'next-intl';

import { Select } from '@/components/ui/select';
import type { SelectOption } from '@/components/ui/select';

import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

// Each language is named in itself, so a visitor finds theirs in any language.
const LANGUAGE_NAMES = { de: 'Deutsch', en: 'English' } as const;

// A switch mounts the root layout again and drops the focus. The target locale is kept outside
// React, so the new switcher can take the focus back.
let focusLocale: string | null = null;

/** Opens the current page in another language. Selecting the current one changes nothing. */
export function LanguageSwitcher() {
  const t = useTranslations('Footer');
  const currentLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const options: SelectOption[] = routing.locales.map((locale) => ({
    key: locale,
    value: LANGUAGE_NAMES[locale],
    lang: locale
  }));

  useEffect(() => {
    if (focusLocale !== currentLocale) return;

    // `contents` has no box of its own, so the button is the element to keep in view.
    const keepInView = () => {
      const button = containerRef.current?.querySelector('button');
      button?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    };
    const resizeObserver = new ResizeObserver(keepInView);
    const stop = () => resizeObserver.disconnect();
    const userEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

    const frame = requestAnimationFrame(() => {
      focusLocale = null;
      containerRef.current?.querySelector('button')?.focus();
      // The page content can arrive after the focus and push the footer out of view.
      resizeObserver.observe(document.body);
      userEvents.forEach((type) =>
        window.addEventListener(type, stop, { once: true, passive: true })
      );
    });
    const timeout = window.setTimeout(stop, 2000);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      userEvents.forEach((type) => window.removeEventListener(type, stop));
      stop();
    };
  }, [currentLocale]);

  return (
    <div ref={containerRef} data-keep-in-view="" className="contents">
      <Select
        trigger={{ variant: 'ghost-foreground', size: 'small' }}
        value={currentLocale}
        label={t('language')}
        placeholder={t('language')}
        options={options}
        side="top"
        align="center"
        onValueChange={(option) => {
          if (option.key === currentLocale) return;

          focusLocale = option.key;
          router.replace(pathname, {
            locale: option.key as (typeof routing.locales)[number],
            scroll: false
          });
        }}
      />
    </div>
  );
}

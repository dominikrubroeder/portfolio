'use client';

import { useState } from 'react';

import { ArrowsRightLeftIcon } from '@heroicons/react/24/outline';

import { Button } from '@/components/ui/button';

import { getThemeOption, THEME_DEFINITIONS } from './theme-definitions';
import { useThemeActions, useThemeSetting } from './theme-hooks';

import type { BaseComponentProps } from '@/lib/types';

const THEME_NAMES: Record<string, string> = {
  default: 'Default',
  wireframe: 'Wireframe'
};

/** The header button: each click selects the next theme with that theme's defaults. */
export function ThemeSwitchButton({ className }: BaseComponentProps) {
  const theme = useThemeSetting('theme');
  const { setTheme } = useThemeActions();
  const [announcement, setAnnouncement] = useState('');

  const index = THEME_DEFINITIONS.findIndex(({ id }) => id === theme.key);
  const next = THEME_DEFINITIONS[(index + 1) % THEME_DEFINITIONS.length];

  const handleClick = () => {
    setTheme(getThemeOption(next.id));
    setAnnouncement(`Theme: ${THEME_NAMES[next.id]}`);
  };

  return (
    <>
      <Button
        variant="ghost-foreground"
        iconOnly
        className={className}
        label={`Switch to ${THEME_NAMES[next.id]} theme`}
        onClick={handleClick}
      >
        <ArrowsRightLeftIcon className="size-5 stroke-2" aria-hidden />
      </Button>

      {/* The result may be out of view, so a polite live region says what changed. */}
      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </>
  );
}

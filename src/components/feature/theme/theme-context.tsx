'use client';

import { useEffect, useLayoutEffect } from 'react';
import type { ReactNode } from 'react';

import { ThemeAnimationsBridge } from './theme-animations-bridge';
import { initThemeStore, syncSystemAppearance } from './theme-store';

/**
 * Restores the saved settings after hydration; the layout effect applies
 * them before the browser paints. It renders
 * `children` unchanged, so no setting change ever re-renders the page tree through this component.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  useLayoutEffect(() => initThemeStore(), []);

  // The appearance always follows the OS, also while the page is open.
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', syncSystemAppearance);
    return () => mediaQuery.removeEventListener('change', syncSystemAppearance);
  }, []);

  return <ThemeAnimationsBridge>{children}</ThemeAnimationsBridge>;
}

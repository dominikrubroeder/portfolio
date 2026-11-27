'use client';

import { useSyncExternalStore } from 'react';

import { Snowfall as ReactSnowfall } from 'react-snowfall';

import { useThemeSetting } from '@/components/feature/theme';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const subscribeToReducedMotion = (onChange: () => void) => {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

export function Snowfall() {
  const { isEnabled } = useThemeSetting('themeAnimationSettings');
  const isEventWinterEnabled = useThemeSetting('isEventWinterEnabled');
  const isInitialized = useThemeSetting('isInitialized');
  // `true` on the server: no snow before the OS preference is known.
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => true
  );

  // Snowfall is a JS canvas animation: it does not mount until the saved settings are
  // read, nor with the scene or animations off, nor with reduced motion.
  if (
    !isInitialized ||
    !isEnabled ||
    !isEventWinterEnabled ||
    prefersReducedMotion
  )
    return null;

  // Fixed to the viewport: the same density on every page, and the canvas does not
  // grow with the page height.
  return <ReactSnowfall style={{ position: 'fixed' }} />;
}

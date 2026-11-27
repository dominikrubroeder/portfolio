'use client';

import { useEffect } from 'react';

/** Scrolls to the top on mount, unless the focus sits in a `data-keep-in-view` control. */
export function ScrollToTop() {
  useEffect(() => {
    // A restored focus (language switcher) must stay on screen.
    if (document.activeElement?.closest('[data-keep-in-view]')) return;

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return null;
}

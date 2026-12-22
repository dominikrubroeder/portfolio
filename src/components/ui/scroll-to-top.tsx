'use client';

import { useEffect } from 'react';

/** Scrolls to the top on mount. */
export function ScrollToTop() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return null;
}

'use client';

import { themeInitializationScript } from './theme-helper';

/**
 * Applies the saved theme before first paint. The script runs only from the server HTML. A language
 * switch mounts the root layout again in the browser, where React cannot run scripts and warns
 * about them, so the client renders it as inert text. `ThemeProvider` applies the theme there.
 */
export function ThemeInitializerScript() {
  return (
    <script
      id="theme-initializer"
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeInitializationScript }}
    />
  );
}

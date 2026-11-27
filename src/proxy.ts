import createMiddleware from 'next-intl/middleware';

import { routing } from '@/i18n/routing';

// Detects the locale and routes it: German at `/`, English at `/en`.
export default createMiddleware(routing);

export const config = {
  // Match all pathnames except:
  // - route handlers without a locale: `/api`, `/agent-view`
  // - `/trpc`, `/_next`, `/_vercel`
  // - paths with a dot (files such as `favicon.ico`)
  matcher: '/((?!api|agent-view|trpc|_next|_vercel|.*\\..*).*)'
};

import { buildAgentViewMarkdown } from '@/components/feature/agent-view';

import { getRequestLocale } from '@/i18n/resolve-locale';

// `?locale=en` returns the English copy; German is the default.
export function GET(request: Request) {
  return new Response(buildAgentViewMarkdown(getRequestLocale(request)), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

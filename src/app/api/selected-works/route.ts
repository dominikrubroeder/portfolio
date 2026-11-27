import { buildSelectedWorksApi } from '@/components/feature/selected-works';

import { getRequestLocale } from '@/i18n/resolve-locale';

// `?locale=en` returns the English copy; German is the default.
export function GET(request: Request) {
  return Response.json(buildSelectedWorksApi(getRequestLocale(request)));
}

import { buildIntroductionApi } from '@/components/feature/introduction';

import { getRequestLocale } from '@/i18n/resolve-locale';

// `?locale=en` returns the English copy; German is the default.
export function GET(request: Request) {
  return Response.json(buildIntroductionApi(getRequestLocale(request)));
}

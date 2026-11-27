import type { routing } from '@/i18n/routing';
import type messages from '@/messages/de.json';

// Types `useTranslations` keys and `useLocale` from the routing config and the
// default-language messages (German is the source; other locales must match it).
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}

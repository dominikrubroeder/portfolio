import { ArrowRightIcon } from '@heroicons/react/16/solid';
import { useLocale, useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';

import { routing } from '@/i18n/routing';

export function AgentViewLink({ className }: { className?: string }) {
  const t = useTranslations('Footer');
  const locale = useLocale();

  return (
    <Button
      variant="ghost-foreground"
      size="small"
      href={
        locale === routing.defaultLocale
          ? '/agent-view'
          : `/agent-view?locale=${locale}`
      }
      localized={false}
      prefetch={false}
      className={className}
    >
      <span>{t('agentView')}</span>
      <ArrowRightIcon />
    </Button>
  );
}

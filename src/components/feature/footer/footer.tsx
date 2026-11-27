import { useTranslations } from 'next-intl';

import { Container } from '@/components/ui/container';
import { ExternalLink } from '@/components/ui/external-link';

import { AgentViewLink } from '@/components/feature/agent-view';
import {
  EVENTS_WINTER_SCENE_ENABLED,
  SantasCap
} from '@/components/feature/events';
import { LanguageSwitcher } from '@/components/feature/language-switcher';

export function Footer() {
  const t = useTranslations('Footer');

  return (
    <>
      <footer className="relative z-200 space-y-4 bg-background pb-6 text-xs">
        <Container
          as="div"
          className="flex flex-wrap items-center justify-center gap-x-6"
        >
          <LanguageSwitcher />
          <AgentViewLink />
        </Container>

        {EVENTS_WINTER_SCENE_ENABLED && (
          <Container as="div" className="text-center">
            <p>
              {t('santaCap')}
              <ExternalLink
                color="muted"
                size="xs"
                href="https://www.svgrepo.com/svg/206754/winter-hat-santa-claus"
                className="ml-1"
                aria-label={t('santaCapLink')}
                title={t('santaCapLink')}
              >
                SVG Repo
              </ExternalLink>
            </p>
          </Container>
        )}

        <Container as="div" className="text-center">
          <p>
            &copy; 2026
            <span className="ml-1.5">Dominik Rubröder</span>
            {EVENTS_WINTER_SCENE_ENABLED && (
              <SantasCap className="ml-1 inline-block h-3 align-baseline" />
            )}
          </p>
        </Container>
      </footer>
    </>
  );
}

import { Container } from '@/components/ui/container';
import { Divider } from '@/components/ui/divider';

import { AgentViewLink } from '@/components/feature/agent-view';
import { LanguageSwitcher } from '@/components/feature/language-switcher';

export function Footer() {
  return (
    <>
      <Divider
        alignment="horizontal"
        animate={false}
        className="mb-6 sm:mb-10"
      />

      <footer className="relative z-200 space-y-4 bg-background pb-6 text-xs">
        <Container
          as="div"
          className="flex flex-wrap items-center justify-center gap-x-6"
        >
          <LanguageSwitcher />
          <AgentViewLink />
        </Container>

        <Container as="div" className="text-center">
          <p>
            &copy; 2026
            <span className="ml-1.5">Dominik Rubröder</span>
          </p>
        </Container>
      </footer>
    </>
  );
}

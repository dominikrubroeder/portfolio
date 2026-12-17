import { EnvelopeIcon } from '@heroicons/react/24/outline';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

import { Avatar } from '@/components/feature/avatar';
import {
  ThemeColorSetting,
  ThemeSwitchButton
} from '@/components/feature/theme';

import { headerIdentity } from './header-content';

/** Hidden for now; set to `true` to bring the theme switch back. */
const SHOW_THEME_SWITCH = false;

export function Header() {
  return (
    <header className="sticky top-0 z-200 h-(--header-height) bg-background lg:relative lg:z-0 lg:h-24">
      {/* One row at every width: identity and controls step down in size below
          `sm`, so nothing moves to a second line. */}
      <Container
        as="div"
        className="flex h-full items-center justify-between gap-2 max-[20rem]:gap-1 lg:h-auto lg:py-4"
      >
        <div className="flex min-w-0 items-center gap-2 max-[20rem]:gap-1.5 sm:gap-3">
          <Avatar
            className="size-9 max-[20rem]:size-8 xs:size-10 sm:size-11 lg:size-14"
            width={56}
            height={56}
            as="Link"
          />

          <div className="min-w-0">
            <div className="text-sm leading-tight font-bold xs:text-[1rem] sm:text-base sm:leading-tight">
              {headerIdentity.name}
            </div>

            <div className="text-xs font-normal text-muted-foreground sm:text-sm">
              {headerIdentity.role}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center xs:gap-1 sm:gap-1.5">
          {SHOW_THEME_SWITCH && (
            <ThemeSwitchButton className="min-w-10 px-2 max-[20rem]:min-w-9 sm:min-w-11 sm:px-3" />
          )}

          <Button
            href={`mailto:${headerIdentity.email}`}
            variant="ghost-foreground"
            iconOnly
            label={`Contact me via ${headerIdentity.email}`}
            className="min-w-10 px-2 max-[20rem]:min-w-9 sm:min-w-11 sm:px-3"
          >
            <EnvelopeIcon aria-hidden />
          </Button>

          <ThemeColorSetting className="flex-nowrap gap-1.5 xs:gap-2" />
        </div>
      </Container>
    </header>
  );
}

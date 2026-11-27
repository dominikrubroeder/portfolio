import { Container } from '@/components/ui/container';

import { Avatar } from '@/components/feature/avatar';
import {
  EVENTS_WINTER_SCENE_ENABLED,
  ThemeWinterToggle
} from '@/components/feature/events';
import {
  ThemeColorSetting,
  ThemeDrawerTrigger
} from '@/components/feature/theme';

import { cn } from '@/lib/utils';

import { headerIdentity } from './header-content';

export function Header() {
  return (
    <header className="sticky top-0 z-200 bg-background lg:relative lg:z-0 lg:h-24">
      <Container
        as="div"
        className="flex items-center justify-between gap-2 py-4 xs:gap-0"
      >
        <div className="flex items-center gap-2 xs:gap-3">
          <Avatar
            className={cn(
              'size-11 lg:size-14',
              EVENTS_WINTER_SCENE_ENABLED && 'size-10 lg:size-12'
            )}
            width={56}
            height={56}
            as="Link"
          />

          <div className="shrink-0">
            <div className="leading-tight font-bold">{headerIdentity.name}</div>

            <div className="flex flex-nowrap text-sm font-normal text-muted-foreground">
              {headerIdentity.role}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <ThemeDrawerTrigger
            eventSetting={
              EVENTS_WINTER_SCENE_ENABLED ? <ThemeWinterToggle /> : null
            }
          />

          <ThemeColorSetting
            includeNeutral={false}
            className="hidden sm:flex"
          />
        </div>
      </Container>
    </header>
  );
}

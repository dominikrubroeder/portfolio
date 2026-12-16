'use client';

import type { ReactNode } from 'react';

import { MinusIcon, PlusIcon } from '@heroicons/react/24/outline';

import { Button, ghostPill } from '@/components/ui/button';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from '@/components/ui/drawer';

import { cn } from '@/lib/utils';

// Headline row and drawer for one list (tools or technologies) of a project. The
// whole row is one button, but the ghost hover belongs to its two parts: the
// headline and the plus each hug their content and react on their own. The list
// comes in as `children`, so it stays out of this client component.
export function ProjectStackDrawer({
  title,
  projectTitle,
  projectSuffix,
  closeLabel,
  onPrimary = false,
  children
}: {
  title: string;
  projectTitle: string;
  /** Completes the name of the button for screen readers: "of <project>". */
  projectSuffix: string;
  closeLabel: string;
  onPrimary?: boolean;
  children: ReactNode;
}) {
  const part = cn(
    ghostPill,
    'inline-flex min-h-11 items-center px-3 py-2 active:scale-95 motion-safe:transition-[scale] motion-safe:duration-300 motion-safe:ease-interactive',
    onPrimary
      ? 'text-primary-foreground after:bg-primary-foreground/15 active:text-primary-foreground'
      : 'text-foreground'
  );

  return (
    <Drawer showSwipeHandle>
      <h3 className="my-0">
        <DrawerTrigger
          render={
            <button
              type="button"
              // Pulled out by the padding of the parts, so text and icon stay on
              // the column.
              className="-mx-3 flex w-[calc(100%+1.5rem)] cursor-pointer items-center justify-between gap-4 rounded-2xl text-left text-2xl font-semibold select-none"
            >
              <span className={part}>
                {title}
                {/* Every card has these rows, so the name says which project. */}
                <span className="sr-only"> {projectSuffix}</span>
              </span>
              <span className={cn(part, 'min-w-11 shrink-0 justify-center')}>
                <PlusIcon className="size-5 stroke-2" aria-hidden />
              </span>
            </button>
          }
        />
      </h3>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription>{projectTitle}</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>{children}</DrawerBody>
        <DrawerFooter>
          <DrawerClose
            className="h-11 w-full"
            render={
              <Button variant="text-muted" iconOnly label={closeLabel}>
                <MinusIcon className="stroke-2" aria-hidden />
              </Button>
            }
          />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

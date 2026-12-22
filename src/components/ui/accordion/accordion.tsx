'use client';

import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

import { ghostPill } from '@/components/ui/button';

import { cn } from '@/lib/utils';

import type {
  AccordionItemProps,
  AccordionPanelProps,
  AccordionProps,
  AccordionTriggerProps
} from './types';

/** Rows that open in place. Several can be open at once, so opening one never closes another. */
export function Accordion({ multiple = true, ...props }: AccordionProps) {
  return <AccordionPrimitive.Root multiple={multiple} {...props} />;
}

export function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <AccordionPrimitive.Item className={cn('py-1', className)} {...props} />
  );
}

// The whole row is one button and the ghost pill covers all of it.
export function AccordionTrigger({
  children,
  as: Heading = 'h3',
  onPrimary = false,
  className
}: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header render={<Heading className="my-0" />}>
      <AccordionPrimitive.Trigger
        className={cn(
          ghostPill,
          // Pulled out by its own padding, so text and icon stay on the column.
          'group/trigger -mx-3 flex min-h-11 w-[calc(100%+1.5rem)] cursor-pointer items-center gap-2 px-3 py-2 text-left text-xl font-semibold select-none',
          onPrimary
            ? 'text-primary-foreground after:bg-primary-foreground/15 active:text-primary-foreground dark:after:bg-primary-foreground/25'
            : 'text-foreground',
          className
        )}
      >
        {/* Points right while closed, down while open. The box is square and keeps its size, and
            its own layer stays on after the turn, so neither icon nor title shifts by a pixel. */}
        <span
          aria-hidden
          className="size-4 shrink-0 will-change-[rotate] group-data-panel-open/trigger:rotate-90 motion-safe:transition-[rotate] motion-safe:duration-300 motion-safe:ease-interactive"
        >
          <ChevronRightIcon className="block size-4 stroke-[3.5]" />
        </span>

        <span className="min-w-0">{children}</span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

// Base UI measures the content and sets the height variable, so CSS alone animates it.
export function AccordionPanel({
  className,
  children,
  ...props
}: AccordionPanelProps) {
  return (
    <AccordionPrimitive.Panel
      className={cn(
        'h-(--accordion-panel-height) overflow-hidden data-ending-style:h-0 data-starting-style:h-0 motion-safe:transition-[height] motion-safe:duration-300 motion-safe:ease-interactive',
        className
      )}
      {...props}
    >
      {children}
    </AccordionPrimitive.Panel>
  );
}

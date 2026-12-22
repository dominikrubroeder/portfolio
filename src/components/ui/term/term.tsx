'use client';

import { useId, useState } from 'react';

import { Tooltip } from '@/components/ui/tooltip';

import { cn } from '@/lib/utils';

import type { TermProps } from './types';

// Inline word with a round dotted accent underline. Hover, focus or a click (tap) shows the
// hint in a tooltip; a click keeps it open until Esc, a click elsewhere or blur.
// The dots are a repeating radial-gradient tile (about 3 px circles, 6 px pitch): native
// `text-decoration: dotted` draws square dots in some browsers, a tile is round everywhere.
export function Term({ hint, children, className }: TermProps) {
  const [open, setOpen] = useState(false);
  const hintId = useId();

  return (
    <Tooltip
      content={hint}
      open={open}
      onOpenChange={setOpen}
      closeOnClick={false}
      render={
        <span
          tabIndex={0}
          aria-describedby={hintId}
          onClick={() => setOpen(true)}
          className={cn(
            'relative cursor-pointer rounded-sm bg-[radial-gradient(circle_at_center,var(--primary)_0.0725rem,transparent_0.0875rem)] bg-size-[0.34rem_0.17rem] bg-position-[0_100%] [background-repeat:round_no-repeat] pb-[0.05em] whitespace-nowrap',
            className
          )}
        />
      }
    >
      {children}
      <span id={hintId} hidden>
        {hint}
      </span>
    </Tooltip>
  );
}

'use client';

import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';

import { cn } from '@/lib/utils';

import type { TooltipProps } from './types';

// Open: the popup fades, grows from 95 % and drifts 4 px away from the trigger. Close: the same
// path back, faster. Without `motion-safe:` it appears and disappears in place; the animations
// switch zeroes the duration in `globals.css`.
const popupMotion = cn(
  'origin-(--transform-origin) data-ending-style:opacity-0 data-starting-style:opacity-0',
  'motion-safe:transition-[opacity,scale,translate] motion-safe:duration-300 motion-safe:ease-interactive',
  'motion-safe:data-ending-style:duration-200 motion-safe:data-ending-style:ease-in-out',
  'motion-safe:data-ending-style:scale-95 motion-safe:data-starting-style:scale-95',
  'motion-safe:data-[side=top]:data-ending-style:translate-y-1 motion-safe:data-[side=top]:data-starting-style:translate-y-1',
  'motion-safe:data-[side=bottom]:data-ending-style:-translate-y-1 motion-safe:data-[side=bottom]:data-starting-style:-translate-y-1',
  'motion-safe:data-[side=left]:data-ending-style:translate-x-1 motion-safe:data-[side=left]:data-starting-style:translate-x-1',
  'motion-safe:data-[side=right]:data-ending-style:-translate-x-1 motion-safe:data-[side=right]:data-starting-style:-translate-x-1'
);

// Pulls the popup from above the trigger back to the middle of it.
const centerOnAnchor = ({
  anchor,
  positioner
}: {
  anchor: { height: number };
  positioner: { height: number };
}) => -(anchor.height + positioner.height) / 2;

export function Tooltip({
  content,
  render,
  children,
  side = 'top',
  centered = false,
  open,
  onOpenChange,
  closeOnClick,
  className
}: TooltipProps) {
  return (
    <TooltipPrimitive.Root
      open={open}
      onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}
    >
      <TooltipPrimitive.Trigger render={render} closeOnClick={closeOnClick}>
        {children}
      </TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Positioner
          side={centered ? 'top' : side}
          sideOffset={centered ? centerOnAnchor : 8}
          collisionAvoidance={centered ? { side: 'none' } : undefined}
          // A centered popup covers its trigger: clicks must pass through.
          className={cn('z-max', centered && 'pointer-events-none')}
        >
          <TooltipPrimitive.Popup
            className={cn(
              'max-w-64 rounded-xl bg-popover px-2.5 py-1.5 text-sm text-popover-foreground ring-1 ring-foreground/10 in-data-[theme=wireframe]:rounded-(--sketch-button-radius)! in-data-[theme=wireframe]:border-[1.5px] in-data-[theme=wireframe]:border-foreground in-data-[theme=wireframe]:ring-0',
              popupMotion,
              // A centered popup grows from its own middle: the anchor origin lies outside it.
              centered && 'origin-center text-center',
              className
            )}
          >
            {content}
          </TooltipPrimitive.Popup>
        </TooltipPrimitive.Positioner>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
}

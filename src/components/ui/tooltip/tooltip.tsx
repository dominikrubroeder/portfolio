'use client';

import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';

import { cn } from '@/lib/utils';

import type { TooltipProps } from './types';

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
              'max-w-64 rounded-xl bg-popover px-2.5 py-1.5 text-sm text-popover-foreground ring-1 ring-foreground/10 in-data-[theme=wireframe]:rounded-(--sketch-button-radius)! in-data-[theme=wireframe]:border-[1.5px] in-data-[theme=wireframe]:border-foreground in-data-[theme=wireframe]:ring-0 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:transition-opacity motion-safe:duration-150',
              centered && 'text-center',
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

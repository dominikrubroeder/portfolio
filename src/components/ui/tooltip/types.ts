import type { ReactElement, ReactNode } from 'react';

export interface TooltipProps {
  /** Text that explains what the action does. */
  content: ReactNode;
  /** The interactive element the tooltip describes (e.g. `<button />`). */
  render: ReactElement;
  /** Content of the interactive element. */
  children?: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** Center the popup over the trigger, for large image triggers. Overrides `side`. */
  centered?: boolean;
  /** Controlled open state. Leave out for the default hover and focus behavior. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Close when the trigger is pressed (default `true`). `false` keeps a clicked tooltip open. */
  closeOnClick?: boolean;
  className?: string;
}

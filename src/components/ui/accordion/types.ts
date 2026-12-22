import type { ReactNode } from 'react';

import type { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';

export type AccordionProps = AccordionPrimitive.Root.Props;
export type AccordionItemProps = AccordionPrimitive.Item.Props;
export type AccordionPanelProps = AccordionPrimitive.Panel.Props;

export type AccordionTriggerProps = {
  children: ReactNode;
  /** Heading element around the button. Pick the level that follows the heading above. */
  as?: 'h3' | 'h4' | 'h5';
  /** Set on a `bg-primary` band: text and pill take `primary-foreground`. */
  onPrimary?: boolean;
  className?: string;
};

import type {
  HTMLAttributeAnchorTarget,
  HTMLAttributes,
  ReactNode
} from 'react';

import type { Locale } from 'next-intl';

export interface ButtonProps extends HTMLAttributes<
  HTMLButtonElement | HTMLAnchorElement
> {
  variant?:
    | 'contained-primary'
    | 'contained-foreground'
    | 'contained-muted'
    | 'contained-white'
    | 'ghost-primary'
    | 'ghost-foreground'
    | 'ghost-muted'
    | 'text-primary'
    | 'text-foreground'
    | 'text-muted'
    | 'link-primary'
    | 'link-foreground'
    | 'link-muted';
  size?: 'tiny' | 'small' | 'medium' | 'large';
  className?: string;
  href?: string;
  target?: HTMLAttributeAnchorTarget;
  download?: boolean;
  hideExternalIndicator?: boolean;
  children: ReactNode;
  customIcon?: boolean;
  /**
   * The button shows an icon without a visible text label, or text of 3
   * characters or fewer. Requires `label`, which becomes the accessible name
   * and the tooltip text.
   */
  iconOnly?: boolean;
  /** Short description of what the action does. Used when `iconOnly`. */
  label?: string;
  /** Next.js `Link` prefetch. Pass `false` for targets that are not pages. */
  prefetch?: boolean;
  /**
   * Internal `href` gets the locale prefix (`/en/…`). Pass `false` for targets
   * outside the localized pages, such as `/agent-view`.
   */
  localized?: boolean;
  /**
   * Switches an internal link to another language (next-intl `Link`), so the
   * visitor's choice is remembered. Ignored when `localized` is `false`.
   */
  locale?: Locale;
}

export interface ReducedButtonProps extends Omit<ButtonProps, 'children'> {
  children?: ReactNode;
}

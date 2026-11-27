import type { ReactNode } from 'react';

export type SelectOption = {
  key: string;
  value: string;
  icon?: ReactNode;
  /** Language of the option text when it differs from the page, e.g. a language named in itself. */
  lang?: string;
  /** Marks the option that equals the theme's default for this setting; the open list shows a "Default" tag. */
  isDefault?: boolean;
};

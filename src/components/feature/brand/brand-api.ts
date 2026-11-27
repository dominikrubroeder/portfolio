import { getBrandGroupLabel } from './brand-group-labels';

import type { Brand } from './brand-types';
import type { Locale } from 'next-intl';

// Serializable part of a `Brand`: the logo is a React node and stays out.
export const toBrandApi = ({ name, description, href, usageLevel }: Brand) => ({
  name,
  href,
  ...(description && { description }),
  ...(usageLevel && { usageLevel })
});

export const toBrandGroupsApi = (
  groups: { group: string; children: Brand[] }[],
  locale: Locale
) =>
  groups.map(({ group, children }) => ({
    group: getBrandGroupLabel(group, locale),
    items: children.map(toBrandApi)
  }));

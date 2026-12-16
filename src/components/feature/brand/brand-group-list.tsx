import { useLocale } from 'next-intl';

import { getBrandGroupLabel } from './brand-group-labels';
import { BrandRowList } from './brand-row-list';

import type { Brand } from './brand-types';

/** Grouped brand rows of the tools and technologies drawers; spacing matches the theme setting sections. */
export function BrandGroupList({
  groups
}: {
  groups: { group: string; children: Brand[] }[];
}) {
  const locale = useLocale();
  const sorted = groups
    .map(({ group, children }) => ({
      group,
      label: getBrandGroupLabel(group, locale),
      children: children.toSorted((a, b) => a.name.localeCompare(b.name))
    }))
    .sort((a, b) => a.label.localeCompare(b.label, locale));

  return (
    <ul className="my-0 grid list-none gap-6 space-y-0">
      {sorted.map(({ group, label, children }) => (
        <li key={group} className="space-y-2">
          <b className="block">{label}</b>

          <BrandRowList brands={children} />
        </li>
      ))}
    </ul>
  );
}

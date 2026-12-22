import { BrandRowList } from './brand-row-list';

import type { Brand } from './brand-types';

/** Grouped brand rows of the tools and technologies drawers; spacing matches the theme setting sections. */
export function BrandGroupList({
  groups
}: {
  groups: { group: string; children: Brand[] }[];
}) {
  const sorted = groups
    .map(({ group, children }) => ({
      group,
      children: children.toSorted((a, b) => a.name.localeCompare(b.name))
    }))
    .sort((a, b) => a.group.localeCompare(b.group, 'en'));

  return (
    <ul className="my-0 grid list-none gap-6 space-y-0">
      {sorted.map(({ group, children }) => (
        <li key={group} className="space-y-2">
          <b className="block">{group}</b>

          <BrandRowList brands={children} />
        </li>
      ))}
    </ul>
  );
}

import { useLocale } from 'next-intl';

import { getBrandGroupLabel } from './brand-group-labels';
import { BrandRow } from './brand-row';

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
      {sorted.map(({ group, label, children }, index) => (
        <li key={group} className="space-y-2">
          <b className="block">{label}</b>

          <ul className="my-0 list-none space-y-5 rounded-xl border bg-background p-4 in-data-[theme=wireframe]:rounded-(--sketch-button-radius)! in-data-[theme=wireframe]:border-[1.5px] in-data-[theme=wireframe]:border-foreground">
            {children.map((brand) => (
              <li key={brand.name}>
                <BrandRow brand={brand} index={index} showDescription={false} />
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

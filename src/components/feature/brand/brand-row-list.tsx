import { BrandRow } from './brand-row';

import type { Brand } from './brand-types';

/** Brands as rows in one card, as in the tools, technologies and project drawers. */
export function BrandRowList({ brands }: { brands: Brand[] }) {
  return (
    <ul className="my-0 list-none space-y-5 rounded-xl border bg-background p-4 in-data-[theme=wireframe]:rounded-(--sketch-button-radius)! in-data-[theme=wireframe]:border-[1.5px] in-data-[theme=wireframe]:border-foreground">
      {brands.map((brand) => (
        <li key={brand.name}>
          <BrandRow brand={brand} showDescription={false} />
        </li>
      ))}
    </ul>
  );
}

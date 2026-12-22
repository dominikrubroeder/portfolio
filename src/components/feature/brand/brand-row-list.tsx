import { cn } from '@/lib/utils';

import { BrandRow } from './brand-row';

import type { Brand } from './brand-types';

/** Brands as rows in one card, as in the tools and technologies drawers and the project accordions. */
export function BrandRowList({
  brands,
  columns = false,
  className
}: {
  brands: Brand[];
  /** Two columns from `sm`, for lists that open inside the page. */
  columns?: boolean;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        'my-0 list-none rounded-xl border bg-background p-4 text-foreground',
        columns ? 'grid space-y-0 gap-x-6 gap-y-4 sm:grid-cols-2' : 'space-y-5',
        className
      )}
    >
      {brands.map((brand) => (
        <li key={brand.name}>
          <BrandRow brand={brand} showDescription={false} />
        </li>
      ))}
    </ul>
  );
}

import { BrandLink } from '@/components/feature/brand';
import type { Brand } from '@/components/feature/brand';
import { Ul } from '@/components/feature/typography';

import { cn } from '@/lib/utils';

export function BrandList({
  brands,
  className
}: {
  brands: Brand[];
  className?: string;
}) {
  return (
    <Ul className={cn('-ml-2.5 flex flex-wrap gap-x-3 gap-y-9', className)}>
      {brands.map((brand, index) => (
        <li key={`brand-link-${brand.name}-${index}`}>
          <BrandLink
            brandLogoId={`brand-link-${brand.name}-${index}`}
            brand={brand}
            labelPosition="bottom"
            showLabel
          />
        </li>
      ))}
    </Ul>
  );
}

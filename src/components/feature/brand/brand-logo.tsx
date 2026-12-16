import { useId } from 'react';

import { cn } from '@/lib/utils';

import { brandLogos } from './brand-logo-registry';

import type { BrandLogoName } from './brand-logo-registry';

const isRegistered = (brand: string): brand is BrandLogoName =>
  Object.hasOwn(brandLogos, brand);

export function BrandLogo({
  brand,
  className = 'size-12'
}: {
  brand: string;
  className?: string;
}) {
  // Logos build `url(#…)` references from the id. A generated id is unique per
  // instance and holds no spaces, which a brand name would bring in.
  const id = useId();

  if (isRegistered(brand)) {
    const Logo = brandLogos[brand];

    return <Logo id={id} className={className} />;
  }

  return (
    <span
      className={cn(
        'flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded border border-transparent bg-muted text-center text-muted-foreground group-hover:border-border group-hover:text-foreground hover:text-foreground motion-safe:transition',
        className
      )}
    >
      {brand.charAt(0)}
    </span>
  );
}

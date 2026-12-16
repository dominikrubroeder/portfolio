import type { ReactNode } from 'react';

import type { UsageLevel } from '@/components/feature/tools';

import type { BrandLogoName } from './brand-logo-registry';

interface BrandDetails {
  description?: string | undefined;
  href: string;
  usageLevel?: UsageLevel | undefined;
}

/** A brand is drawn from the logo registry by its name, or brings its own logo. */
export type Brand = BrandDetails &
  (
    | { name: BrandLogoName; logo?: ReactNode }
    | { name: string; logo: ReactNode }
  );

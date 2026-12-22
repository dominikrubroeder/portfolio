import type { BrandLogoName } from '@/components/feature/brand';

import { technologies } from './technologies-data';

export function getTechnologies({ names }: { names: BrandLogoName[] }) {
  const allTechnologies = technologies.map((group) => group.children).flat();
  const byName = new Map(
    allTechnologies.map((technology) => [technology.name, technology])
  );

  return names
    .map((name) => byName.get(name))
    .filter(
      (technology): technology is (typeof allTechnologies)[number] =>
        technology !== undefined
    );
}

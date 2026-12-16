import { BrandLink } from '@/components/feature/brand';
import { FIGMA_FILE_URL } from '@/components/feature/figma-embed';
import { getTools } from '@/components/feature/tools';

import type { BaseComponentProps } from '@/lib/types';

export function ButtonFigma({
  className
}: Pick<BaseComponentProps, 'className'>) {
  const figma = getTools({ names: ['Figma'] })?.[0];

  if (!figma) return null;

  return (
    <BrandLink
      brand={figma}
      size="small"
      href={FIGMA_FILE_URL}
      label="Open my design system in Figma"
      className={className}
    />
  );
}

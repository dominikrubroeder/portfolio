import { useTranslations } from 'next-intl';

import { BrandLink } from '@/components/feature/brand';
import { getTools } from '@/components/feature/tools';

import type { BaseComponentProps } from '@/lib/types';

export function ButtonFigma({ id, className }: BaseComponentProps) {
  const t = useTranslations('ProfileLinks');
  const figma = getTools({ names: ['Figma'] })?.[0];

  if (!figma) return null;

  return (
    <BrandLink
      brandLogoId={id || 'button-figma'}
      brand={figma}
      size="small"
      href="https://www.figma.com/design/yGICVbl9clikVNXP2Lkkue/Portfolio-Design-System?node-id=745-2"
      label={t('figma')}
      className={className}
    />
  );
}

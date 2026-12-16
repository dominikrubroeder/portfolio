import { useTranslations } from 'next-intl';

import { BrandLink } from '@/components/feature/brand';
import { getTools } from '@/components/feature/tools';

import type { BaseComponentProps } from '@/lib/types';

export function ButtonGithub({
  className
}: Pick<BaseComponentProps, 'className'>) {
  const t = useTranslations('ProfileLinks');
  const github = getTools({ names: ['GitHub'] })?.[0];

  return (
    <BrandLink
      brand={github}
      size="small"
      href="https://github.com/dominikrubroeder"
      label={t('github')}
      className={className}
    />
  );
}

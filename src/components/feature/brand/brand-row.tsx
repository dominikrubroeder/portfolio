import Link from 'next/link';

import { ArrowUpRightIcon } from '@heroicons/react/16/solid';
import { useTranslations } from 'next-intl';

import { Tooltip } from '@/components/ui/tooltip';

import { BrandLogo } from '@/components/feature/brand';
import type { Brand } from '@/components/feature/brand';

export function BrandRow({
  brand,
  showDescription = true
}: {
  brand: Brand;
  showDescription?: boolean;
}) {
  const t = useTranslations('Brand');
  const tUi = useTranslations('Ui');

  const content = (
    <>
      <div className="flex items-center gap-6 sm:gap-8">
        {/* The name next to it says what the logo says. */}
        <span aria-hidden className="contents">
          <BrandLogo
            brand={brand.name}
            className="size-8 shrink-0 xs:size-11 sm:size-12 [&>svg]:size-8 xs:[&>svg]:size-11"
          />
        </span>

        <div className="break-words">
          <b>{brand.name}</b>

          {showDescription && brand.description && (
            <p className="hidden leading-snug font-normal text-muted-foreground sm:block">
              {brand.description}
            </p>
          )}

          <span className="sr-only"> {tUi('opensInNewTab')}</span>
        </div>
      </div>

      <ArrowUpRightIcon
        aria-hidden
        className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground"
      />
    </>
  );

  const linkProps = {
    href: brand.href,
    target: '_blank',
    rel: 'noopener noreferrer',
    className:
      'group relative flex items-center justify-between gap-3 rounded-2xl p-2 hover:bg-muted motion-safe:transition xs:gap-4 xl:gap-8'
  };

  // The visible name is the accessible name. A name of 3 characters or fewer
  // ("X", "v0") also gets a tooltip that says what the row does.
  return brand.name.length <= 3 ? (
    <Tooltip
      content={t('openWebsite', { name: brand.name })}
      render={<Link {...linkProps} />}
    >
      {content}
    </Tooltip>
  ) : (
    <Link {...linkProps}>{content}</Link>
  );
}

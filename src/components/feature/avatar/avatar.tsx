import Image from 'next/image';

import { useTranslations } from 'next-intl';

import { Tooltip } from '@/components/ui/tooltip';

import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

// Wireframe draws the photo as a hand-cut blob (`--sketch-blob-radius`, like the
// color swatches) instead of a perfect circle.
const AVATAR_IMAGE_CLASS =
  'shrink-0 rounded-full border-2 in-data-[theme=wireframe]:rounded-(--sketch-blob-radius) in-data-[theme=wireframe]:border-foreground';

export function Avatar({
  width,
  height,
  as,
  className
}: {
  width: number;
  height: number;
  as?: 'Image' | 'Link';
  className?: string;
}) {
  const t = useTranslations('Avatar');

  if (as === 'Image')
    return (
      <Image
        src="/avatar.jpg"
        alt={t('alt')}
        width={width}
        height={height}
        className={cn(AVATAR_IMAGE_CLASS, className)}
        draggable={false}
        loading="eager"
      />
    );

  return (
    <Tooltip
      content={t('goToIntroduction')}
      side="bottom"
      render={
        <Link
          href="/"
          className="shrink-0 interactive hover:scale-[1.06] active:scale-[0.98] motion-safe:transition"
          aria-label={t('goToIntroduction')}
        />
      }
    >
      <Image
        src="/avatar.jpg"
        alt={t('alt')}
        width={width}
        height={height}
        className={cn(AVATAR_IMAGE_CLASS, className)}
        draggable={false}
        loading="eager"
      />
    </Tooltip>
  );
}

import type { ComponentProps } from 'react';

import { ArrowUpRightIcon } from '@heroicons/react/16/solid';
import { useTranslations } from 'next-intl';

import { cn } from '@/lib/utils';

// Link to another site inside running text. It stays `inline`, so it wraps with
// the sentence, and its visible text is its accessible name.
export function ExternalLink({
  href,
  color = 'primary',
  className,
  showExternalIndicator = true,
  children,
  ...rest
}: {
  href: string;
  color?: 'primary' | 'primary-foreground' | 'foreground' | 'muted';
  showExternalIndicator?: boolean;
  children: string;
} & Omit<ComponentProps<'a'>, 'href' | 'children' | 'color'>) {
  const t = useTranslations('Ui');

  // The last word and the icon stay together, so the icon never wraps alone.
  const lastWordStart = children.lastIndexOf(' ') + 1;

  return (
    <a
      {...rest}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'rounded-sm underline underline-offset-4',
        color === 'primary' &&
          'text-primary-text hover:text-primary-text-hover',
        // On a `bg-primary` band the color stays; the underline marks hover.
        color === 'primary-foreground' &&
          'text-primary-foreground hover:text-primary-foreground hover:no-underline',
        color === 'foreground' && 'text-foreground hover:text-primary-text',
        color === 'muted' && 'text-muted-foreground hover:text-foreground',
        className
      )}
    >
      {children.slice(0, lastWordStart)}

      <span className="whitespace-nowrap">
        {children.slice(lastWordStart)}

        {showExternalIndicator && (
          <ArrowUpRightIcon
            aria-hidden
            className="ml-0.5 inline size-[1em] align-[-0.125em]"
          />
        )}
      </span>

      <span className="sr-only"> {t('opensInNewTab')}</span>
    </a>
  );
}

import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

export function Ul({
  headline,
  headlineClassName,
  offsetLeft,
  listStyle = 'marker',
  className,
  containerClassName,
  children,
  ...rest
}: {
  headline?: string | ReactNode;
  offsetLeft?: boolean;
  listStyle?: 'marker' | 'none';
  headlineClassName?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
} & React.HTMLAttributes<HTMLUListElement>) {
  return (
    <div className={cn(containerClassName)}>
      {headline && (
        <b className={cn('block text-foreground', headlineClassName)}>
          {headline}
        </b>
      )}

      <ul
        className={cn(
          '[&>li]:text-current',
          offsetLeft && 'pl-4',
          listStyle === 'marker' && 'leading-7',
          listStyle === 'none' && 'list-none',
          className
        )}
        {...rest}
      >
        {children}
      </ul>
    </div>
  );
}

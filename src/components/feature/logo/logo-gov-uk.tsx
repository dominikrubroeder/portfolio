import { cn } from '@/lib/utils';

import { defaultLogoSquareSize } from './logo-config';

import type { LogoProps } from './logo-types';

/** Text wordmark, not an official logo. */
export function LogoGovUk({ id, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      xmlns="http://www.w3.org/2000/svg"
      id={id}
      className={cn(defaultLogoSquareSize, className)}
    >
      <text
        x="64"
        y="64"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="34"
        fontWeight="700"
        fill="currentColor"
      >
        GOV.UK
      </text>
    </svg>
  );
}

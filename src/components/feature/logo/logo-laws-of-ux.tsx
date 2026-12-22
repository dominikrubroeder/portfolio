import { cn } from '@/lib/utils';

import { defaultLogoSquareSize } from './logo-config';

import type { LogoProps } from './logo-types';

/** Official Laws of UX logo, from the header of https://lawsofux.com. */
export function LogoLawsOfUx({ id, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      id={id}
      className={cn(defaultLogoSquareSize, className)}
    >
      <path d="M20 38c9.941.0 18-8.059 18-18S29.941 2 20 2 2 10.059 2 20s8.059 18 18 18zm0 2C8.954 40 0 31.046.0 20S8.954.0 20 0s20 8.954 20 20-8.954 20-20 20z" />
      <path d="M7.854 7.854v24.292h24.292V7.854H7.854zm-2-2h28.292v28.292H5.854V5.854z" />
      <path d="M20 10.326 9.09 32.146h21.82L20 10.326zm0-4.472 14.146 28.292H5.854L20 5.854z" />
    </svg>
  );
}

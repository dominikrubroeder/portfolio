import type { ReactNode } from 'react';

import type { StaticImageData } from 'next/image';

import type { Brand } from '@/components/feature/brand';

// Plain text, or an object with an optional link and optional nested `items` (sublist, any depth).
export type ProjectResponsibility =
  | string
  | {
      text: string;
      link?: { label: string; href: string };
      items?: ProjectResponsibility[];
    };

// One paragraph of project copy.
// A link turns the first occurrence of its `label` in the text into a link.
export type ProjectParagraph = {
  text: string;
  links?: { label: string; href: string }[];
};

export interface Project {
  title: string;
  displayTitle?: string;
  customer?: string;
  category: string[];
  // A project without a public page has no URL: no call to action and no preview link.
  url?: string;
  isCurrent: boolean;
  isActive: boolean;
  description?: ProjectParagraph[];
  timeframe?: string;
  logo?: ReactNode;
  // Where the logo links to when the project has no public page of its own.
  logoLink?: { label: string; href: string };
  role?: string[];
  responsibilities?: ProjectResponsibility[];
  tools?: Brand[];
  // Research and guidelines the work rests on, not software.
  resources?: Brand[];
  technologies?: Brand[];
  demoUrls?: { label: string; src: string }[] | undefined;
  previewImage?: StaticImageData;
  notes?: ProjectParagraph[];
}

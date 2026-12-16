import type { StaticImageData } from 'next/image';

import { getProjects } from './selected-works-translations';

import type {
  ProjectParagraph,
  ProjectResponsibility
} from './selected-works-types';
import type { Locale } from 'next-intl';

// Rendered width of a preview image. Next.js builds the `srcset` from it.
const PROJECT_IMAGE_WIDTH = 1920;
// Displayed width: the panorama width, below it the full viewport. The browser
// picks the `srcset` file from it.
const PROJECT_IMAGE_SIZES = '(min-width: 82rem) 82rem, 100vw';

// Size props of a preview image. `width` and `height` keep the ratio of the real
// file, so the space reserved before it loads matches the loaded image and the page
// does not jump.
export function getProjectImageSize(image: StaticImageData) {
  return {
    width: PROJECT_IMAGE_WIDTH,
    height: Math.round((PROJECT_IMAGE_WIDTH * image.height) / image.width),
    sizes: PROJECT_IMAGE_SIZES
  };
}

export function getProject({
  title,
  locale
}: {
  title: string;
  locale: Locale;
}) {
  return getProjects(locale).find((project) => project.title === title);
}

// Paragraphs as one plain text, separated by a blank line.
export function getParagraphsText(paragraphs?: ProjectParagraph[]) {
  return paragraphs?.map(({ text }) => text).join('\n\n');
}

export function getParagraphsMarkdown(paragraphs?: ProjectParagraph[]) {
  return getParagraphsText(
    paragraphs?.map(({ text, links = [] }) => ({
      text: links.reduce(
        (result, { label, href }) =>
          result.replace(label, `[${label}](${href})`),
        text
      )
    }))
  );
}

export function getResponsibilityText(responsibility: ProjectResponsibility) {
  return typeof responsibility === 'string'
    ? responsibility
    : responsibility.text;
}

export function getResponsibilityMarkdown(
  responsibility: ProjectResponsibility
): string {
  if (typeof responsibility === 'string') return responsibility;

  const { link, items } = responsibility;
  const text = link
    ? responsibility.text.replace(link.label, `[${link.label}](${link.href})`)
    : responsibility.text;

  if (!items?.length) return text;

  const sublist = items
    .map((item) =>
      `- ${getResponsibilityMarkdown(item)}`
        .split('\n')
        .map((line) => `  ${line}`)
        .join('\n')
    )
    .join('\n');

  return `${text}\n${sublist}`;
}

import { Fragment } from 'react';
import type { ReactNode } from 'react';

import { ExternalLink } from '@/components/ui/external-link';

import type { ProjectParagraph } from './selected-works-types';

// Project copy with links. The first occurrence of each link label becomes an
// external link; a label that is not in the text is ignored.
export function ProjectLinkedText({
  paragraph: { text, links = [] }
}: {
  paragraph: ProjectParagraph;
}) {
  const found = links
    .map((link) => ({ ...link, start: text.indexOf(link.label) }))
    .filter(({ start }) => start >= 0)
    .toSorted((a, b) => a.start - b.start);

  const parts: ReactNode[] = [];
  let end = 0;

  for (const { label, href, start } of found) {
    parts.push(
      <Fragment key={href}>
        {text.slice(end, start)}
        <ExternalLink href={href}>{label}</ExternalLink>
      </Fragment>
    );
    end = start + label.length;
  }

  return (
    <>
      {parts}
      {text.slice(end)}
    </>
  );
}

// One paragraph of a project description.
export function ProjectParagraphText({
  paragraph
}: {
  paragraph: ProjectParagraph;
}) {
  return (
    <p className="text-foreground">
      <ProjectLinkedText paragraph={paragraph} />
    </p>
  );
}

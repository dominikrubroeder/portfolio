import { ExternalLink } from '@/components/ui/external-link';

import { Ul } from '@/components/feature/typography';

import { getResponsibilityText } from './selected-works-helper';

import type { ProjectResponsibility } from './selected-works-types';

// Plain text, or text with the first occurrence of `link.label` turned into an external link.
export function ProjectResponsibilityText({
  responsibility
}: {
  responsibility: ProjectResponsibility;
}) {
  if (typeof responsibility === 'string') return responsibility;

  if (!responsibility.link) return responsibility.text;

  const { label, href } = responsibility.link;
  const [before, ...rest] = responsibility.text.split(label);

  return (
    <>
      {before}
      <ExternalLink href={href}>{label}</ExternalLink>
      {rest.join(label)}
    </>
  );
}

// One `li` of a responsibilities list: the text plus its nested sublist, if any.
export function ProjectResponsibilityItem({
  responsibility,
  keyPrefix
}: {
  responsibility: ProjectResponsibility;
  keyPrefix: string;
}) {
  const items =
    typeof responsibility === 'string' ? undefined : responsibility.items;

  return (
    <li>
      <ProjectResponsibilityText responsibility={responsibility} />

      {items?.length ? (
        <Ul listStyle="disc" className="my-2">
          {items.map((item) => {
            const key = `${keyPrefix}-${getResponsibilityText(item)}`;

            return (
              <ProjectResponsibilityItem
                key={key}
                responsibility={item}
                keyPrefix={key}
              />
            );
          })}
        </Ul>
      ) : null}
    </li>
  );
}

import type { ReactNode } from 'react';

import { Blockquote } from '@/components/ui/blockquote';
import { ExternalLink } from '@/components/ui/external-link';
import { Term } from '@/components/ui/term';

import { Ul } from '@/components/feature/typography';

import { cn } from '@/lib/utils';

import type {
  IntroductionLink,
  IntroductionParagraph
} from './introduction-content';

type IntroductionStatementParagraphsProps = {
  paragraphs?: IntroductionParagraph[];
  terms?: Record<string, string>;
  className?: string;
};

// Marks the first occurrence of each term with a dotted underline and a tooltip.
function TermText({
  text,
  terms
}: {
  text: string;
  terms?: Record<string, string>;
}): ReactNode {
  const entries = Object.entries(terms ?? {});
  const match = entries.find(([term]) => text.includes(term));

  if (!match) return text;

  const [term, hint] = match;
  const [before, ...rest] = text.split(term);
  const remaining = Object.fromEntries(entries.filter(([key]) => key !== term));

  return (
    <>
      <TermText text={before} terms={remaining} />
      <Term hint={hint}>{term}</Term>
      <TermText text={rest.join(term)} terms={remaining} />
    </>
  );
}

function BoldText({
  text,
  phrases = [],
  links
}: {
  text: string;
  phrases?: string[];
  links?: IntroductionLink[];
}) {
  const match = phrases
    .map((phrase) => ({ phrase, index: text.indexOf(phrase) }))
    .filter(({ index }) => index >= 0)
    .sort((a, b) => a.index - b.index)[0];

  if (!match) return <LinkedText text={text} links={links} />;

  const before = text.slice(0, match.index);
  const after = text.slice(match.index + match.phrase.length);

  return (
    <>
      <LinkedText text={before} links={links} />
      <strong>{match.phrase}</strong>
      <BoldText text={after} phrases={phrases} links={links} />
    </>
  );
}

// Turns the first occurrence of each link label into an external link; the text
// around it still gets its terms marked.
function LinkedText({
  text,
  links = [],
  terms
}: {
  text: string;
  links?: IntroductionLink[];
  terms?: Record<string, string>;
}): ReactNode {
  const link = links.find(({ label }) => text.includes(label));

  if (!link) return <TermText text={text} terms={terms} />;

  const [before, ...rest] = text.split(link.label);
  const remaining = links.filter((other) => other !== link);

  return (
    <>
      <LinkedText text={before} links={remaining} terms={terms} />
      <ExternalLink href={link.href}>{link.label}</ExternalLink>
      <LinkedText
        text={rest.join(link.label)}
        links={remaining}
        terms={terms}
      />
    </>
  );
}

export function IntroductionStatementParagraphs({
  paragraphs,
  terms,
  className
}: IntroductionStatementParagraphsProps) {
  if (!paragraphs?.length) return null;

  return (
    <div className={cn('mt-5 space-y-3', className)}>
      {paragraphs.map((paragraph) =>
        typeof paragraph === 'string' ? (
          <p key={paragraph}>
            <TermText text={paragraph} terms={terms} />
          </p>
        ) : 'text' in paragraph ? (
          <p key={paragraph.text}>
            <BoldText
              text={paragraph.text}
              phrases={paragraph.bold}
              links={paragraph.links}
            />
          </p>
        ) : 'list' in paragraph ? (
          <Ul key={paragraph.list[0]} className="my-0 space-y-2">
            {paragraph.list.map((item) => {
              const lead = paragraph.leads?.find((label) =>
                item.startsWith(label)
              );

              return (
                <li key={item}>
                  {lead && <b>{lead}</b>}
                  <LinkedText
                    text={item.slice(lead?.length ?? 0)}
                    links={paragraph.links}
                    terms={terms}
                  />
                </li>
              );
            })}
          </Ul>
        ) : (
          <Blockquote
            key={paragraph.quote}
            author={
              paragraph.authorHref && paragraph.author ? (
                <ExternalLink href={paragraph.authorHref}>
                  {paragraph.author}
                </ExternalLink>
              ) : (
                paragraph.author
              )
            }
            horizontalOffset={false}
            centered={false}
            className="my-5"
          >
            <BoldText text={paragraph.quote} phrases={paragraph.bold} />
          </Blockquote>
        )
      )}
    </div>
  );
}

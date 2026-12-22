import { ArrowUpRightIcon } from '@heroicons/react/16/solid';

import { ghostPill } from '@/components/ui/button';

import { LogoGithub } from '@/components/feature/logo';

import { cn } from '@/lib/utils';

import { getSkills, type Skill } from './skills-data';

// Every row has the same padding, pulled out by the same margin, so text stays on
// the column and the ghost pill of a published skill has room around it.
const ROW = '-mx-3 px-3 py-3';

function SkillText({ name, description, href }: Skill) {
  return (
    <div className="flex gap-4">
      {/* The logo says where the link goes, so an unpublished skill has none. The column
          stays, to keep all names on one edge. */}
      <span aria-hidden className="mt-1 flex w-8 shrink-0 self-start">
        {href && <LogoGithub id={`skill-${name}-github`} className="size-8" />}
      </span>
      <div className="min-w-0">
        <h4 className="mt-0 mb-1 flex items-center gap-1.5 text-xl">
          <span>{name}</span>
          {href && (
            <ArrowUpRightIcon
              aria-hidden
              className="size-5 shrink-0 text-muted-foreground"
            />
          )}
        </h4>
        <p className="mb-0 text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

export function SkillsList() {
  return (
    <ul className="my-0 list-none space-y-1 pl-0">
      {getSkills().map((skill) => (
        <li key={skill.name} className="list-none pl-0 before:hidden">
          {skill.href ? (
            <a
              href={skill.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                ghostPill,
                ROW,
                'interactive-none focus-visible:ring-ring/50 block outline-none focus-visible:ring-3'
              )}
            >
              <SkillText {...skill} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <div className={ROW}>
              <SkillText {...skill} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

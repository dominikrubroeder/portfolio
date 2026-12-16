import Image from 'next/image';

import { Animate } from '@/components/ui/animate';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Tooltip } from '@/components/ui/tooltip';

import { BrandRowList } from '@/components/feature/brand';
import { H2, Ul } from '@/components/feature/typography';

import { cn } from '@/lib/utils';

import {
  getProjectImageSize,
  getResponsibilityText
} from './selected-works-helper';
import {
  ProjectLinkedText,
  ProjectParagraphText
} from './selected-works-paragraph';
import { ProjectResponsibilityItem } from './selected-works-responsibility';
import { ProjectStackDrawer } from './selected-works-stack-drawer';

import type { Project, ProjectCardVariant } from './selected-works-types';

const STACK_COPY = {
  tools: { title: 'Tools & Resources', close: 'Close tools and resources' },
  technologies: { title: 'Technologies', close: 'Close technologies' }
};

// Project card of `/selected-works`. `hero` is the full-bleed `bg-primary` band
// with the featured project, `list` is the quiet card of the other projects.
export function ProjectCard({
  project,
  variant = 'list'
}: {
  project: Project;
  variant?: ProjectCardVariant;
}) {
  const isHero = variant === 'hero';
  const openLabel = `Open ${project.title} in a new tab`;

  // The preview (or the logo) is an image-only link, so a tooltip names its action.
  const visual = project.previewImage ? (
    <Image
      src={project.previewImage}
      alt={`${project.title} preview image`}
      {...getProjectImageSize(project.previewImage)}
      className="block w-full"
      draggable={false}
      placeholder="blur"
      preload={isHero}
    />
  ) : (
    <div className="flex h-44 w-full items-center justify-center [&>svg]:max-h-32 [&>svg]:max-w-60">
      {project.logo}
    </div>
  );

  const visualLink = project.url && (project.previewImage || project.logo) && (
    <Tooltip
      content={openLabel}
      centered
      render={
        <a
          href={project.url}
          aria-label={openLabel}
          target="_blank"
          rel="noopener noreferrer"
          // The large image keeps its size on press, unlike other links.
          className="relative mx-auto block max-w-container-panorama active:scale-100"
        />
      }
    >
      {visual}
    </Tooltip>
  );

  const header = (
    <div>
      <H2
        className={cn(
          'sticky-none',
          isHero ? 'mb-0 text-primary-foreground' : 'mb-2'
        )}
      >
        {project.title}
      </H2>
    </div>
  );

  const description = project.description?.map((paragraph) => (
    <ProjectParagraphText
      key={paragraph.text}
      paragraph={paragraph}
      onPrimary={isHero}
    />
  ));

  const responsibilities = project.responsibilities?.length ? (
    <Ul
      headline="Responsible fields"
      listStyle="disc"
      className={isHero ? 'text-primary-foreground' : 'text-foreground'}
      headlineClassName={isHero ? 'text-primary-foreground' : undefined}
    >
      {project.responsibilities.map((aspect) => (
        <ProjectResponsibilityItem
          key={`${project.title}-${getResponsibilityText(aspect)}`}
          responsibility={aspect}
          keyPrefix={project.title}
        />
      ))}
    </Ul>
  ) : null;

  // Set apart from the copy above, but still close enough to belong to it.
  const cta = project.url && (
    <div className="mt-4">
      <Button
        variant={isHero ? 'contained-white' : 'text-primary'}
        href={project.url}
      >
        View {project.title}
      </Button>
    </div>
  );

  // Tools and technologies are detail: a headline each, the list waits in its drawer.
  const stack = (['tools', 'technologies'] as const).flatMap((key) =>
    project[key]?.length ? [{ key, brands: project[key] }] : []
  );

  // The timeframe is a small label over its value; each list is a headline row
  // that opens its drawer.
  const stackRows = (project.timeframe || stack.length > 0) && (
    <div className={cn('mt-6', isHero && 'text-primary-foreground')}>
      {project.timeframe && (
        // The value carries the emphasis.
        <dl className={cn('py-1', stack.length > 0 && 'pb-2')}>
          <dt className="text-sm">Timeframe</dt>
          <dd className="font-semibold">
            {project.timeframe}
            {project.isActive && ` – $Present`}
          </dd>
        </dl>
      )}

      {stack.map(({ key, brands }) => (
        <div key={key} className="py-1">
          <ProjectStackDrawer
            title={STACK_COPY[key].title}
            projectTitle={project.title}
            projectSuffix={`of ${project.title}`}
            closeLabel={STACK_COPY[key].close}
            onPrimary={isHero}
          >
            <BrandRowList brands={brands} />
          </ProjectStackDrawer>
        </div>
      ))}
    </div>
  );

  const notes = project.notes && (
    <div className="mt-3 space-y-1">
      {project.notes.map((note) => (
        <small
          key={note.text}
          className={cn('block', isHero && 'text-primary-foreground')}
        >
          <ProjectLinkedText paragraph={note} onPrimary={isHero} />
        </small>
      ))}
    </div>
  );

  if (isHero) {
    return (
      <Animate>
        <Container
          as="section"
          size="full-width"
          className="z-100 animate-in-to-left-100 space-y-5 bg-primary py-12"
        >
          {project.previewImage && visualLink}

          <Container as="div">
            {header}

            {description}

            {responsibilities}

            {cta}

            {notes}

            {stackRows}
          </Container>
        </Container>
      </Animate>
    );
  }

  return (
    <Animate>
      <div className="space-y-4">
        {/* The image is as wide as the hero image, the copy stays in the reading column. */}
        {visualLink}

        <Container as="div">
          <div className="space-y-2">
            {header}

            {description}

            {responsibilities}
          </div>

          {cta}

          {notes}

          {stackRows}
        </Container>
      </div>
    </Animate>
  );
}

import Image from 'next/image';

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger
} from '@/components/ui/accordion';
import { Animate } from '@/components/ui/animate';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Tooltip } from '@/components/ui/tooltip';

import { BrandRowList } from '@/components/feature/brand';
import { Ul } from '@/components/feature/typography';

import {
  getProjectImageSize,
  getResponsibilityText
} from './selected-works-helper';
import {
  ProjectLinkedText,
  ProjectParagraphText
} from './selected-works-paragraph';
import { ProjectResponsibilityItem } from './selected-works-responsibility';

import type { Project } from './selected-works-types';

const STACK_TITLES = {
  tools: 'Tools',
  resources: 'Research & Guidelines',
  technologies: 'Technologies'
};

// The preview files hold a browser window with a transparent margin for its shadow.
// These insets are that margin (the same in every file), so only the window reacts.
const PREVIEW_HIT_AREA =
  'pointer-events-auto absolute top-[3.3%] right-[2.8%] bottom-[6.4%] left-[2.8%]';

// Project card of `/selected-works`. Every project uses the same one.
export function ProjectCard({ project }: { project: Project }) {
  // The project page, or the page of the logo when the project has none.
  const visualTarget = project.url
    ? { label: `Open ${project.title} in a new tab`, href: project.url }
    : project.logoLink;

  // The preview (or the logo) is an image-only link, so a tooltip names its action.
  const visual = project.previewImage ? (
    <>
      <Image
        src={project.previewImage}
        alt={`${project.title} preview image`}
        {...getProjectImageSize(project.previewImage)}
        className="block w-full"
        draggable={false}
        placeholder="blur"
      />
      <span aria-hidden className={PREVIEW_HIT_AREA} />
    </>
  ) : (
    <div className="flex h-44 w-full items-center justify-center">
      {/* The padding makes the logo a touch target of at least 44 px. */}
      <span className="pointer-events-auto p-2 [&>svg]:max-h-32 [&>svg]:max-w-60">
        {project.logo}
      </span>
    </div>
  );

  const visualLink = visualTarget && (project.previewImage || project.logo) && (
    <Tooltip
      content={visualTarget.label}
      centered
      render={
        <a
          href={visualTarget.href}
          aria-label={visualTarget.label}
          target="_blank"
          rel="noopener noreferrer"
          // The link is as wide as the panorama, but only the visible window or logo in it
          // takes the pointer, so the tooltip never opens over empty space.
          // The large image keeps its size on press, unlike other links.
          className="pointer-events-none relative mx-auto block max-w-container-panorama active:scale-100"
        />
      }
    >
      {visual}
    </Tooltip>
  );

  const header = (
    <div>
      <h3 className="mb-3">{project.displayTitle ?? project.title}</h3>
      {project.displayTitle && (
        <dl className="flex flex-wrap gap-x-8 gap-y-2">
          <div className="flex flex-col">
            <dt className="order-2 text-sm">Project</dt>
            <dd className="order-1 font-semibold">{project.title}</dd>
          </div>
          <div className="flex flex-col">
            <dt className="order-2 text-sm">Customer</dt>
            <dd className="order-1 font-semibold">
              {project.customer ?? project.title}
            </dd>
          </div>
          {project.role?.length ? (
            <div className="flex flex-col">
              <dt className="order-2 text-sm">My Role</dt>
              <dd className="order-1 font-semibold">
                {project.role.join(', ')}
              </dd>
            </div>
          ) : null}
          {project.timeframe && (
            <div className="flex basis-full flex-col">
              <dt className="order-2 text-sm">Timeframe</dt>
              <dd className="order-1 font-semibold">
                {project.timeframe}
                {project.isActive && ' – Present'}
              </dd>
            </div>
          )}
        </dl>
      )}
    </div>
  );

  const description = project.description?.map((paragraph) => (
    <ProjectParagraphText key={paragraph.text} paragraph={paragraph} />
  ));

  const responsibilities = project.responsibilities?.length ? (
    <Ul headline="Responsible fields" className="text-foreground">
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
      <Button variant="text-primary" href={project.url}>
        View {project.title}
      </Button>
    </div>
  );

  // Tools, resources and technologies are detail: a headline each, the list opens below it.
  const stack = (['tools', 'resources', 'technologies'] as const).flatMap(
    (key) => (project[key]?.length ? [{ key, brands: project[key] }] : [])
  );

  const stackRows = stack.length > 0 && (
    <Accordion className="mt-6">
      {stack.map(({ key, brands }) => (
        <AccordionItem key={key} value={key}>
          <AccordionTrigger as="h4">
            {STACK_TITLES[key]}
            {/* Every card has these rows, so the name says which project. */}
            <span className="sr-only"> of {project.title}</span>
          </AccordionTrigger>
          {/* No border, so there is no visible card: the logos line up with the
              text column, and the panel is pulled out to leave room for the hover
              surface of the rows. */}
          <AccordionPanel className="-mx-3">
            <BrandRowList
              brands={brands}
              columns
              className="mt-2 mb-4 border-0 px-1 py-0"
            />
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );

  const notes = project.notes && (
    <div className="mt-3 space-y-1">
      {project.notes.map((note) => (
        <small key={note.text} className="block">
          <ProjectLinkedText paragraph={note} />
        </small>
      ))}
    </div>
  );

  return (
    <Animate>
      <div className="space-y-4">
        {/* The image has the panorama width, the copy stays in the reading column. */}
        {visualLink}

        {/* Without a link target, the logo stands unlinked. */}
        {!project.previewImage && !visualTarget && project.logo && visual}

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

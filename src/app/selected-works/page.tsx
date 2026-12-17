import type { Metadata } from 'next';

import { getImageProps } from 'next/image';

import { ArrowDownIcon } from '@heroicons/react/24/outline';
import { preload } from 'react-dom';

import { Animate } from '@/components/ui/animate';
import { Blockquote } from '@/components/ui/blockquote';
import { Container } from '@/components/ui/container';
import { Divider } from '@/components/ui/divider';
import { PageTemplate } from '@/components/ui/page-template';

import { FigmaEmbed } from '@/components/feature/figma-embed';
import {
  getParagraphsText,
  getProject,
  getProjectImageSize,
  getProjectsHeroBlockquote,
  getProjectsHeroHighlight,
  HERO_PROJECT_TITLE,
  ProjectCard,
  projects
} from '@/components/feature/selected-works';
import { SkillsList } from '@/components/feature/skills';
import { Ul } from '@/components/feature/typography';

import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';
import { getWorksListJsonLd, JsonLd, seoTitle } from '@/lib/seo';
import { pageAlternates } from '@/lib/seo/alternates';
import { pageOpenGraph } from '@/lib/seo/open-graph';

export const instant = false;

// Full width, so the sticky background covers the wide imagery scrolling under
// it, with the text on the reading column. The room below is margin, so the stuck
// bar stays as low as it was.
const SECTION_HEADING =
  'mb-6 sm:mb-10 px-[calc(max(0px,(100%-var(--spacing-container-readable))/2)+1rem)] xl:px-[calc((100%-var(--spacing-container-readable))/2)]';

// Its own stacking context, so the `z-20` containers inside scroll under the heading.
const SECTION_CONTENT = 'relative z-0 space-y-8 sm:space-y-12';

// Table of contents and section anchors, one source for both.
const SECTIONS = {
  customer: { id: 'customer-projects', title: 'Customer projects' },
  personal: { id: 'personal-projects', title: 'Personal projects' }
};

const TITLE = 'Selected works';
const DESCRIPTION =
  'My project contribution and responsible fields from 2021 – 2026';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: pageAlternates('/selected-works'),
  openGraph: pageOpenGraph({
    href: '/selected-works',
    title: seoTitle(TITLE),
    description: DESCRIPTION,
    imageAlt: 'Profile image Dominik Rubröder'
  })
};

// The images render inside client reveal wrappers, so `preload` on <Image>
// emits no <link> in the server HTML. Preload the hero image here; the list
// images sit below the fold and load lazily.
function preloadHeroImage() {
  const image = getProject(HERO_PROJECT_TITLE)?.previewImage;

  if (!image) return;

  const { props } = getImageProps({
    src: image,
    alt: '',
    ...getProjectImageSize(image)
  });

  preload(props.src, {
    as: 'image',
    imageSrcSet: props.srcSet,
    imageSizes: props.sizes,
    fetchPriority: 'high'
  });
}

export default function SelectedWorksPage() {
  const projectsHeroHighlight = getProjectsHeroHighlight();

  preloadHeroImage();

  const heroProject = getProject(HERO_PROJECT_TITLE);
  const listProjects = projects.filter(
    (project) => project.title !== heroProject?.title
  );

  return (
    <>
      <JsonLd
        data={getWorksListJsonLd({
          url: `${ROUTING_PUBLIC_DOMAIN}/selected-works`,
          name: seoTitle(TITLE),
          description: DESCRIPTION,
          works: [...(heroProject ? [heroProject] : []), ...listProjects].map(
            (project) => ({
              name: project.title,
              url: project.url,
              description: getParagraphsText(project.description)
            })
          )
        })}
      />

      <PageTemplate
        h1={TITLE}
        heroDescription={getProjectsHeroBlockquote().map((sentence, index) =>
          sentence === projectsHeroHighlight ? (
            <Blockquote
              key={`project-blockquote-sentence-${index}`}
              className="my-3"
            >
              {sentence}
            </Blockquote>
          ) : (
            <p key={`project-blockquote-sentence-${index}`}>{sentence}</p>
          )
        )}
      >
        <Container as="div">
          <nav aria-label="Table of contents">
            <Ul className="my-0">
              {Object.values(SECTIONS).map(({ id, title }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="inline-flex items-center gap-1.5"
                  >
                    {title}
                    <ArrowDownIcon
                      aria-hidden
                      className="size-4 shrink-0 stroke-2 text-muted-foreground"
                    />
                  </a>
                </li>
              ))}
            </Ul>
          </nav>
        </Container>

        <Divider />

        {/* The section, not a column inside it, holds each heading, so the heading
            stays stuck for as long as its content scrolls. */}
        <section id={SECTIONS.customer.id} className="scroll-mt-responsive">
          <h2 className={SECTION_HEADING}>{SECTIONS.customer.title}</h2>

          <div className={SECTION_CONTENT}>
            {heroProject && (
              <ProjectCard project={heroProject} variant="hero" />
            )}

            <Divider />

            <Container as="div" size="full-width">
              <Ul listStyle="none" className="space-y-10 sm:space-y-12">
                {listProjects.map((project, index) => (
                  // The dots divider sits inside the item, so the list holds items only.
                  <li key={project.title} className="space-y-10 sm:space-y-12">
                    <ProjectCard project={project} />

                    {index + 1 !== listProjects.length && <Divider />}
                  </li>
                ))}
              </Ul>
            </Container>
          </div>
        </section>

        <Divider />

        <section id={SECTIONS.personal.id} className="scroll-mt-responsive">
          <h2 className={SECTION_HEADING}>{SECTIONS.personal.title}</h2>

          <div className={SECTION_CONTENT}>
            <Animate>
              <Container as="div">
                <h3>Custom skills</h3>
                <SkillsList />
              </Container>
            </Animate>

            <Divider />

            <Animate>
              <Container as="div">
                <h3>Designing my system</h3>
              </Container>
              <FigmaEmbed />
            </Animate>
          </div>
        </section>
      </PageTemplate>
    </>
  );
}

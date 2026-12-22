import type { Metadata } from 'next';

import { Animate } from '@/components/ui/animate';
import { Blockquote } from '@/components/ui/blockquote';
import { Container } from '@/components/ui/container';
import { Divider } from '@/components/ui/divider';
import { PageTemplate } from '@/components/ui/page-template';

import { FigmaEmbed } from '@/components/feature/figma-embed';
import {
  getParagraphsText,
  getProjectsHeroBlockquote,
  getProjectsHeroHighlight,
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

// Section titles and their anchors, so a section can be linked directly.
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

export default function SelectedWorksPage() {
  const projectsHeroHighlight = getProjectsHeroHighlight();

  return (
    <>
      <JsonLd
        data={getWorksListJsonLd({
          url: `${ROUTING_PUBLIC_DOMAIN}/selected-works`,
          name: seoTitle(TITLE),
          description: DESCRIPTION,
          works: projects.map((project) => ({
            name: project.title,
            url: project.url,
            description: getParagraphsText(project.description)
          }))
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
        <Divider />

        {/* The section, not a column inside it, holds each heading, so the heading
            stays stuck for as long as its content scrolls. */}
        <section id={SECTIONS.customer.id} className="scroll-mt-responsive">
          <h2 className={SECTION_HEADING}>{SECTIONS.customer.title}</h2>

          <div className={SECTION_CONTENT}>
            <Container as="div" size="full-width">
              <Ul listStyle="none" className="space-y-10 sm:space-y-12">
                {projects.map((project, index) => (
                  // The dots divider sits inside the item, so the list holds items only.
                  <li key={project.title} className="space-y-10 sm:space-y-12">
                    <ProjectCard project={project} />

                    {index + 1 !== projects.length && <Divider />}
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

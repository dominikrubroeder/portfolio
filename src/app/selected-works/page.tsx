import type { Metadata } from 'next';

import { getImageProps } from 'next/image';

import { preload } from 'react-dom';

import { Blockquote } from '@/components/ui/blockquote';
import { Container } from '@/components/ui/container';
import { Divider } from '@/components/ui/divider';
import { PageTemplate } from '@/components/ui/page-template';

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
import { Ul } from '@/components/feature/typography';

import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';
import { getWorksListJsonLd, JsonLd, seoTitle } from '@/lib/seo';
import { pageAlternates } from '@/lib/seo/alternates';
import { pageOpenGraph } from '@/lib/seo/open-graph';

export const instant = false;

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
        <Divider />

        {heroProject && <ProjectCard project={heroProject} variant="hero" />}

        <Divider />

        <Container as="section" size="full-width">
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
      </PageTemplate>
    </>
  );
}

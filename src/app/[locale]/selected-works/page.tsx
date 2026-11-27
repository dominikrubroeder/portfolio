import type { Metadata } from 'next';

import { getImageProps } from 'next/image';

import { getLocale, getTranslations } from 'next-intl/server';
import { preload } from 'react-dom';

import { Blockquote } from '@/components/ui/blockquote';
import { Container } from '@/components/ui/container';
import { DotsDivider } from '@/components/ui/dots-divider';
import { PageTemplate } from '@/components/ui/page-template';

import {
  getProject,
  getProjectImageSize,
  getProjects,
  getProjectsHeroBlockquote,
  getProjectsHeroHighlight,
  HERO_PROJECT_TITLE,
  ProjectCard
} from '@/components/feature/selected-works';
import { Ul } from '@/components/feature/typography';

import { getPathname } from '@/i18n/navigation';
import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';
import { getWorksListJsonLd, JsonLd, seoTitle } from '@/lib/seo';
import { pageAlternates } from '@/lib/seo/alternates';
import { pageOpenGraph } from '@/lib/seo/open-graph';

import type { Locale } from 'next-intl';

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations('Metadata');
  const title = t('selectedWorks.title');
  const description = t('selectedWorks.description');

  return {
    title,
    description,
    alternates: pageAlternates('/selected-works', locale),
    openGraph: pageOpenGraph({
      href: '/selected-works',
      locale,
      title: seoTitle(title),
      description,
      imageAlt: t('profileImageAlt')
    })
  };
}

// Number of list images (after the hero) preloaded in the server HTML.
// The rest load lazily, so the 3-6 MB wallpapers do not compete with the hero.
const PRELOADED_LIST_IMAGES = 1;

// The images render inside client reveal wrappers, so `preload` on <Image>
// emits no <link> in the server HTML. Preload the above-the-fold ones here.
function preloadProjectImages(locale: Locale) {
  const projects = getProjects(locale);
  const listProjects = projects.filter(
    (project) => project.title !== HERO_PROJECT_TITLE && project.previewImage
  );
  const heroProject = getProject({ title: HERO_PROJECT_TITLE, locale });

  const targets = [
    ...(heroProject?.previewImage
      ? [{ project: heroProject, isHero: true }]
      : []),
    ...listProjects
      .slice(0, PRELOADED_LIST_IMAGES)
      .map((project) => ({ project, isHero: false }))
  ];

  for (const { project, isHero } of targets) {
    if (!project.previewImage) continue;

    const { props } = getImageProps({
      src: project.previewImage,
      alt: '',
      ...getProjectImageSize(project.previewImage, isHero ? 'hero' : 'list')
    });

    preload(props.src, {
      as: 'image',
      imageSrcSet: props.srcSet,
      imageSizes: props.sizes,
      fetchPriority: isHero ? 'high' : 'auto'
    });
  }
}

export default async function SelectedWorksPage() {
  const locale = await getLocale();
  const t = await getTranslations('Metadata');
  const projects = getProjects(locale);
  const projectsHeroHighlight = getProjectsHeroHighlight(locale);

  preloadProjectImages(locale);

  const heroProject = getProject({ title: HERO_PROJECT_TITLE, locale });
  const listProjects = projects.filter(
    (project) => project.title !== heroProject?.title
  );

  const title = t('selectedWorks.title');

  return (
    <>
      <JsonLd
        data={getWorksListJsonLd({
          url: `${ROUTING_PUBLIC_DOMAIN}${getPathname({ href: '/selected-works', locale })}`,
          locale,
          name: seoTitle(title),
          description: t('selectedWorks.description'),
          works: [...(heroProject ? [heroProject] : []), ...listProjects].map(
            (project) => ({
              name: project.title,
              url: project.url,
              description: project.description
            })
          )
        })}
      />

      <PageTemplate
        h1={t('selectedWorks.title')}
        heroDescription={getProjectsHeroBlockquote(locale).map(
          (sentence, index) =>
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
        <DotsDivider />

        {heroProject && <ProjectCard project={heroProject} variant="hero" />}

        <DotsDivider />

        <Container as="section">
          <Ul className="space-y-10 sm:space-y-12">
            {listProjects.map((project, index) => (
              // The dots divider sits inside the item, so the list holds items only.
              <li key={project.title} className="space-y-10 sm:space-y-12">
                <ProjectCard project={project} />

                {index + 1 !== listProjects.length && <DotsDivider />}
              </li>
            ))}
          </Ul>
        </Container>
      </PageTemplate>
    </>
  );
}

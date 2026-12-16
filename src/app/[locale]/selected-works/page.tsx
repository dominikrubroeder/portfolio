import type { Metadata } from 'next';

import { getImageProps } from 'next/image';

import { getLocale, getTranslations } from 'next-intl/server';
import { preload } from 'react-dom';

import { Blockquote } from '@/components/ui/blockquote';
import { Container } from '@/components/ui/container';
import { Divider } from '@/components/ui/divider';
import { PageTemplate } from '@/components/ui/page-template';

import {
  getParagraphsText,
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

// The images render inside client reveal wrappers, so `preload` on <Image>
// emits no <link> in the server HTML. Preload the hero image here; the list
// images sit below the fold and load lazily.
function preloadHeroImage(locale: Locale) {
  const image = getProject({
    title: HERO_PROJECT_TITLE,
    locale
  })?.previewImage;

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

export default async function SelectedWorksPage() {
  const locale = await getLocale();
  const t = await getTranslations('Metadata');
  const projects = getProjects(locale);
  const projectsHeroHighlight = getProjectsHeroHighlight(locale);

  preloadHeroImage(locale);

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
              description: getParagraphsText(project.description)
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
        <Divider />

        {heroProject && <ProjectCard project={heroProject} variant="hero" />}

        <Divider />

        <Container as="section" size="full-width">
          <Ul className="space-y-10 sm:space-y-12">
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

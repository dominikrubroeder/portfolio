import { Fragment } from 'react';

import type { Metadata } from 'next';

import { getLocale, getTranslations } from 'next-intl/server';

import { Animate } from '@/components/ui/animate';
import { Container } from '@/components/ui/container';
import { DotsDivider } from '@/components/ui/dots-divider';
import { ScrollToTop } from '@/components/ui/scroll-to-top';

import { BrandList } from '@/components/feature/brand';
import {
  getDesignPrincipleText,
  getDesignPrinciples
} from '@/components/feature/design-principles';
import {
  getIntroductionStatements,
  IntroductionStatementParagraphs
} from '@/components/feature/introduction';
import { PageNavigationBar } from '@/components/feature/page-navigation-bar';
import {
  DrawerTechnologies,
  mainTechnologies
} from '@/components/feature/technologies';
import { DrawerTools, mainTools } from '@/components/feature/tools';
import { H2, Ol } from '@/components/feature/typography';

import { getPathname } from '@/i18n/navigation';
import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';
import { getProfilePageJsonLd, JsonLd, seoTitle } from '@/lib/seo';
import { pageAlternates } from '@/lib/seo/alternates';

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: pageAlternates('/', await getLocale()) };
}

/** Stagger for the first statements, which can be above the fold. */
const MIDDLE_DELAYS = [0.32, 0.44];

export default async function IntroductionPage() {
  const locale = await getLocale();
  const t = await getTranslations('Home');
  const meta = await getTranslations('Metadata');
  // Roles come from the position at either end, so adding or removing a statement
  // in the content never leaves the page reading past the list.
  const [hero, ...statements] = getIntroductionStatements(locale);
  const middle = statements.slice(0, -1);
  const [band] = statements.slice(-1);
  const designPrinciples = getDesignPrinciples(locale);

  return (
    <>
      <ScrollToTop />

      <JsonLd
        data={getProfilePageJsonLd({
          url: `${ROUTING_PUBLIC_DOMAIN}${getPathname({ href: '/', locale })}`,
          locale,
          name: seoTitle(meta('introduction')),
          description: meta('description')
        })}
      />

      {/* Pulled up into the top padding of `main`: the header already separates.
          The bottom margins make the visible gap below the dot (to the capitals
          of the statement) equal to the gap above it (to the avatar). */}
      <DotsDivider
        dots={1}
        delay={-250}
        className="-mt-2 mb-3 sm:-mt-4 sm:mb-4.5 lg:-mt-8 lg:mb-4"
      />

      <Animate delay={0.16}>
        <Container as="section">
          <h1 className="text-statement font-semibold text-balance text-foreground">
            {hero.text}
          </h1>
          <IntroductionStatementParagraphs
            paragraphs={hero.paragraphs}
            terms={hero.terms}
          />
        </Container>
      </Animate>

      {/* The primary action: reveals as soon as any of it is on screen (no -100px
          inset), so it never waits for a scroll on a short first screen. */}
      <Animate delay={0.32} viewport={{ once: true, margin: '0px' }}>
        <PageNavigationBar />
      </Animate>

      <Animate>
        <Container as="section">
          <h2>{t('principles')}</h2>

          <Ol>
            {designPrinciples.map((principle) => (
              <li key={principle.id}>{getDesignPrincipleText(principle)}</li>
            ))}
          </Ol>
        </Container>
      </Animate>

      <DotsDivider />

      {middle.map((statement, index) => (
        <Fragment key={statement.text}>
          <Animate delay={MIDDLE_DELAYS[index]}>
            <Container as="section">
              <div className="text-statement font-semibold text-balance text-foreground">
                {statement.text}
              </div>
              <IntroductionStatementParagraphs
                paragraphs={statement.paragraphs}
              />
            </Container>
          </Animate>

          <DotsDivider />
        </Fragment>
      ))}

      <Animate className="bg-primary text-primary-foreground">
        <Container as="section">
          <div className="mb-0 py-10 text-statement font-semibold text-balance text-primary-foreground sm:py-12">
            {band.text}
          </div>
          <IntroductionStatementParagraphs
            paragraphs={band.paragraphs}
            className="-mt-3 pb-10 text-primary-foreground sm:pb-12"
          />
        </Container>
      </Animate>

      <DotsDivider />

      <Animate>
        <Container as="section">
          <H2 className="flex items-center justify-between gap-4">
            {t('mainTools')} <DrawerTools />
          </H2>
          <BrandList brands={mainTools} />
        </Container>
      </Animate>

      <Animate>
        <Container as="section">
          <H2 className="flex items-center justify-between gap-4">
            {t('mainTechnologies')} <DrawerTechnologies />
          </H2>
          <BrandList brands={mainTechnologies} />
        </Container>
      </Animate>
    </>
  );
}

import { Fragment } from 'react';

import type { Metadata } from 'next';

import { ArrowRightIcon } from '@heroicons/react/16/solid';
import { getLocale, getTranslations } from 'next-intl/server';

import { Animate } from '@/components/ui/animate';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Divider } from '@/components/ui/divider';
import { ScrollToTop } from '@/components/ui/scroll-to-top';

import { BrandList } from '@/components/feature/brand';
import {
  getDesignPrinciples,
  getDesignPrincipleText
} from '@/components/feature/design-principles';
import { FigmaEmbed } from '@/components/feature/figma-embed';
import { RESUME_PDF_HREF } from '@/components/feature/footer';
import {
  getAboutMe,
  getIntroductionStatements,
  IntroductionStatementParagraphs
} from '@/components/feature/introduction';
import {
  ButtonCertificate,
  ButtonFigma,
  ButtonGithub,
  ButtonLinkedin
} from '@/components/feature/profile-links';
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

/** Stagger for the middle statements. */
const MIDDLE_DELAYS = [0.32, 0.44];

/* The space around a divider is measured to what is visible. These take back what a
   heading adds above its letters: the sticky `h2` padding, or a statement's line box. */
const HEADED_SECTION = '-mt-2 lg:-mt-5';
const STATEMENT =
  '-mt-1 text-statement font-semibold text-balance text-foreground sm:-mt-2';

export default async function IntroductionPage() {
  const locale = await getLocale();
  const t = await getTranslations('Home');
  const meta = await getTranslations('Metadata');
  const nav = await getTranslations('Navigation');
  // Roles come from the position at either end, so adding or removing a statement
  // in the content never leaves the page reading past the list.
  const [hero, claim, ...statements] = getIntroductionStatements(locale);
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
      <Divider
        dots={1}
        delay={-250}
        className="-mt-2 mb-3 sm:-mt-4 sm:mb-4.5 lg:-mt-8 lg:mb-4"
      />

      <Animate delay={0.16}>
        <Container as="section">
          <h1>{hero.text}</h1>
          <IntroductionStatementParagraphs
            paragraphs={hero.paragraphs}
            terms={hero.terms}
          />

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
              <Button href="/selected-works" className="whitespace-nowrap">
                {nav('selectedWorks')}
                <ArrowRightIcon />
              </Button>
              <Button
                href={RESUME_PDF_HREF}
                variant="ghost-foreground"
                className="whitespace-nowrap"
              >
                {nav('resume')}
              </Button>
            </div>

            <div className="flex w-full justify-center sm:ml-auto sm:w-auto">
              <ButtonFigma />
              <ButtonGithub />
              <ButtonLinkedin />
              <ButtonCertificate
                name="Atomic Design"
                id="header-atomic-design"
              />
              <ButtonCertificate name="Subatomic" id="header-subatomic" />
            </div>
          </div>
        </Container>
      </Animate>

      <Divider />

      {/* Sticky headings stay outside the reveal: a reveal around them would fade and
          shift their background while they are stuck. Only the content below glides in. */}
      <Container as="section" className={HEADED_SECTION}>
        <h2>{t('aboutMe')}</h2>

        <Animate>
          <IntroductionStatementParagraphs
            paragraphs={getAboutMe(locale)}
            className="mt-0"
          />
        </Animate>
      </Container>

      <Divider />

      <Container as="section" className={HEADED_SECTION}>
        <h2>{t('principles')}</h2>

        <Animate>
          <Ol>
            {designPrinciples.map((principle) => (
              <li key={principle.id}>{getDesignPrincipleText(principle)}</li>
            ))}
          </Ol>
        </Animate>
      </Container>

      <Divider />

      <Container as="section" className={HEADED_SECTION}>
        <h2>{t('designSystem')}</h2>

        <Animate>
          <FigmaEmbed />
        </Animate>
      </Container>

      <Divider />

      <Animate>
        <Container as="section">
          <div className={STATEMENT}>{claim.text}</div>
          <IntroductionStatementParagraphs
            paragraphs={claim.paragraphs}
            terms={claim.terms}
          />
        </Container>
      </Animate>

      <Divider />

      {middle.map((statement, index) => (
        <Fragment key={statement.text}>
          <Animate delay={MIDDLE_DELAYS[index]}>
            <Container as="section">
              <div className={STATEMENT}>{statement.text}</div>
              <IntroductionStatementParagraphs
                paragraphs={statement.paragraphs}
              />
            </Container>
          </Animate>

          <Divider />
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

      <Divider />

      <Container as="section" className={HEADED_SECTION}>
        <H2 className="flex items-center justify-between gap-2 [&>button]:-my-1 [&>button]:-mr-3">
          {t('mainTools')} <DrawerTools />
        </H2>

        <Animate>
          <BrandList brands={mainTools} />
        </Animate>
      </Container>

      <Container as="section" className={HEADED_SECTION}>
        <H2 className="flex items-center justify-between gap-2 [&>button]:-my-1 [&>button]:-mr-3">
          {t('mainTechnologies')} <DrawerTechnologies />
        </H2>

        <Animate>
          <BrandList brands={mainTechnologies} />
        </Animate>
      </Container>
    </>
  );
}

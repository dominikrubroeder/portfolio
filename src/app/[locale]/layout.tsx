import '@/app/globals.css';
import '@/app/cursor.css';
import type { ReactNode } from 'react';
import { Suspense } from 'react';

import type { Metadata } from 'next';

import { JetBrains_Mono, Outfit, Patrick_Hand } from 'next/font/google';
import { notFound } from 'next/navigation';
import { locale as rootLocale } from 'next/root-params';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';

import { ScrollToTop } from '@/components/ui/scroll-to-top';

import {
  EVENTS_WINTER_SCENE_ENABLED,
  Snowfall
} from '@/components/feature/events';
import { Footer } from '@/components/feature/footer';
import { Header } from '@/components/feature/header';
import { IntroProvider } from '@/components/feature/intro';
import {
  ThemeInitializerScript,
  ThemeProvider
} from '@/components/feature/theme';

import { routing } from '@/i18n/routing';
import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';
import { getSiteJsonLd, JsonLd, SEO_SITE_NAME, seoTitle } from '@/lib/seo';
import { pageOpenGraph } from '@/lib/seo/open-graph';
import { cn } from '@/lib/utils';

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit'
});

// Only inline code uses it: no preload, the browser fetches it when a `Code` renders.
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-jetbrains-mono'
});

const patrickHand = Patrick_Hand({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-patrick-hand'
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations('Metadata');

  const title = seoTitle(t('introduction'));
  const description = t('description');

  return {
    // Pages set `title: 'Page'` and the template adds the rest; the default is the introduction.
    title: { default: title, template: seoTitle('%s') },
    description,
    metadataBase: new URL(ROUTING_PUBLIC_DOMAIN),
    openGraph: pageOpenGraph({
      href: '/',
      locale,
      title,
      description,
      imageAlt: t('profileImageAlt')
    }),
    authors: [{ name: SEO_SITE_NAME, url: ROUTING_PUBLIC_DOMAIN }]
  };
}

export default async function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  const locale = await rootLocale();

  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return (
    <html
      lang={locale}
      className={cn(
        'scroll-smooth bg-background',
        outfit.variable,
        patrickHand.variable,
        jetbrainsMono.variable
      )}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className="relative flex min-h-screen flex-col overflow-x-hidden bg-background font-body text-base leading-normal font-normal text-foreground selection:bg-primary selection:text-primary-foreground">
        <NextIntlClientProvider>
          <ThemeProvider>
            <ThemeInitializerScript />
            <JsonLd data={getSiteJsonLd(t('description'))} />

            <IntroProvider>
              <Header />

              <main className="relative flex-1 space-y-8 pt-3 pb-8 sm:space-y-12 sm:pt-8 sm:pb-12">
                <Suspense>
                  <ScrollToTop />
                </Suspense>

                {EVENTS_WINTER_SCENE_ENABLED && <Snowfall />}

                {children}
              </main>

              <Footer />
            </IntroProvider>
          </ThemeProvider>
        </NextIntlClientProvider>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

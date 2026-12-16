import '@/app/globals.css';
import '@/app/cursor.css';
import type { ReactNode } from 'react';
import { Suspense } from 'react';

import type { Metadata } from 'next';

import { Outfit, Patrick_Hand } from 'next/font/google';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { ScrollToTop } from '@/components/ui/scroll-to-top';

import { Footer } from '@/components/feature/footer';
import { Header } from '@/components/feature/header';
import { IntroProvider } from '@/components/feature/intro';
import {
  ThemeInitializerScript,
  ThemeProvider
} from '@/components/feature/theme';

import { ROUTING_PUBLIC_DOMAIN } from '@/lib/routing';
import { getSiteJsonLd, JsonLd, SEO_SITE_NAME, seoTitle } from '@/lib/seo';
import { SEO_LANGUAGE, SEO_SITE_DESCRIPTION } from '@/lib/seo/constants';
import { pageOpenGraph } from '@/lib/seo/open-graph';
import { cn } from '@/lib/utils';

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit'
});

const patrickHand = Patrick_Hand({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-patrick-hand'
});

const TITLE = seoTitle('Introduction');

export const metadata: Metadata = {
  // Pages set `title: 'Page'` and the template adds the rest; the default is the introduction.
  title: { default: TITLE, template: seoTitle('%s') },
  description: SEO_SITE_DESCRIPTION,
  metadataBase: new URL(ROUTING_PUBLIC_DOMAIN),
  openGraph: pageOpenGraph({
    href: '/',
    title: TITLE,
    description: SEO_SITE_DESCRIPTION,
    imageAlt: 'Profile image Dominik Rubröder'
  }),
  authors: [{ name: SEO_SITE_NAME, url: ROUTING_PUBLIC_DOMAIN }]
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={SEO_LANGUAGE}
      className={cn(
        'scroll-smooth bg-background',
        outfit.variable,
        patrickHand.variable
      )}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className="relative flex min-h-screen flex-col overflow-x-hidden bg-background font-body text-base leading-normal font-normal text-foreground selection:bg-primary selection:text-primary-foreground">
        <ThemeProvider>
          <ThemeInitializerScript />
          <JsonLd data={getSiteJsonLd(SEO_SITE_DESCRIPTION)} />

          <IntroProvider>
            <Header />

            <main className="relative flex-1 space-y-8 pt-3 pb-8 sm:space-y-12 sm:pt-8 sm:pb-12">
              <Suspense>
                <ScrollToTop />
              </Suspense>

              {children}
            </main>

            <Footer />
          </IntroProvider>
        </ThemeProvider>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

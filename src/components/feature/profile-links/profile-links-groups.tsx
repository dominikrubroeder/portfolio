import type { ReactNode } from 'react';

import { EnvelopeIcon } from '@heroicons/react/24/outline';

import { Button } from '@/components/ui/button';
import { IconAtomicDesign, IconAtomicDesignTokens } from '@/components/ui/icon';

import { BrandLogo } from '@/components/feature/brand';
import { FIGMA_FILE_URL } from '@/components/feature/figma-embed';
import { footerCertifications } from '@/components/feature/footer';
import { headerIdentity } from '@/components/feature/header';
import { LogoLinkedin } from '@/components/feature/logo';
import { socials } from '@/components/feature/socials';

const certificateHref = (name: string) =>
  footerCertifications.find((item) => item.name === name)?.href ?? '';

const linkedinHref =
  socials.find((social) => social.name === 'LinkedIn')?.href ?? '';

const brandLogoClassName =
  'flex size-6 shrink-0 items-center justify-center [&>img]:size-6 [&>svg]:size-6';

const groups: {
  title: string;
  links: { href: string; label: string; icon: ReactNode }[];
}[] = [
  {
    title: 'Certifications',
    links: [
      {
        href: certificateHref('Atomic Design'),
        label: 'Atomic Design certificate',
        icon: <IconAtomicDesign />
      },
      {
        href: certificateHref('Subatomic'),
        label: 'Subatomic Design certificate',
        icon: <IconAtomicDesignTokens id="profile-links-subatomic" />
      }
    ]
  },
  {
    title: 'Get insights',
    links: [
      {
        href: FIGMA_FILE_URL,
        label: 'My design system in Figma',
        icon: <BrandLogo brand="Figma" className={brandLogoClassName} />
      },
      {
        href: 'https://github.com/dominikrubroeder/skills',
        label: 'My skills repository on GitHub',
        icon: <BrandLogo brand="GitHub" className={brandLogoClassName} />
      }
    ]
  },
  {
    title: 'Get in touch',
    links: [
      {
        href: `mailto:${headerIdentity.email}`,
        label: headerIdentity.email,
        icon: <EnvelopeIcon aria-hidden />
      },
      {
        href: linkedinHref,
        label: 'My LinkedIn profile',
        icon: <LogoLinkedin id="profile-links-linkedin" />
      }
    ]
  }
];

/** Icon and label links to certificates, work and contact, one `h3` per group. */
export function ProfileLinkGroups() {
  return groups.map((group) => (
    <div key={group.title} className="mt-6 first-of-type:mt-0">
      <h3 className="mt-0 mb-1">{group.title}</h3>

      {/* Pulled out by the button padding, so the icons line up with the text. */}
      <ul className="-mx-3 my-0 flex list-none flex-wrap space-y-0 gap-x-2 p-0">
        {group.links.map((link) => (
          <li key={link.href} className="m-0 p-0">
            <Button
              href={link.href}
              variant="ghost-foreground"
              hideExternalIndicator
              className="[&>img]:size-6 [&>svg]:size-6"
            >
              {link.icon}
              {link.label}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  ));
}

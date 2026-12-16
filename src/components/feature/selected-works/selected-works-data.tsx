import { LogoTrodat } from '@/components/feature/logo';
import { getTechnologies } from '@/components/feature/technologies';
import { getTools } from '@/components/feature/tools';

import previewAngermaier from '@/public/selected-works/project-angermaier-preview-wallpaper-compressed.png';
import previewHdPlus from '@/public/selected-works/project-hd-plus-preview-wallpaper-compressed.png';
import previewSautershop from '@/public/selected-works/project-sautershop-preview-wallpaper-compressed.png';
import previewSegmueller from '@/public/selected-works/project-segmueller-preview-wallpaper-compressed.png';
import previewValueBooster from '@/public/selected-works/project-value-booster-preview-wallpaper-compressed.png';
import previewWeinmannSchanz from '@/public/selected-works/project-weinmann-schanz-preview-wallpaper 1.png';

import type { Project } from './selected-works-types';

export const projects: Project[] = [
  {
    title: 'AI Cockpit',
    category: ['AI', 'Agents'],
    isCurrent: true,
    isActive: true,
    timeframe: 'September 2026',
    description: [
      {
        text: 'The age of agents is here. So are their services, such as agents for custom workflow scenarios that serve an often customer-specific purpose. The AI Cockpit is a control center for these services.'
      },
      {
        text: 'In the cockpit I design flows where users deal with product, sales or consulting agents.'
      },
      {
        text: 'Another big focus is a holistic workflow: the customer adds an idea with specific customer context, and the agent provides suggestions to investigate this idea, matching their request.'
      },
      {
        text: 'The general task is to maintain user guidance, reasoning and traceability of agent decisions, and a clean UI despite much information being displayed.'
      }
    ]
  },
  {
    title: 'Value Booster Commerce OS',
    category: ['Headless', 'B2B', 'B2C', 'Ecommerce'],
    url: 'https://www.mediawave.de/accelerators',
    description: [
      {
        text: 'The design system was rebuilt from the ground up. Aligning design and code patterns and a scalable architecture were especially important.'
      },
      {
        text: 'The goal of the project is to build a B2B and B2C blueprint for the ecommerce industry: new customer projects start with a flexible entry-level solution and an adaptable brand identity for a redesign or replatforming of their online presence.'
      }
    ],
    isCurrent: true,
    isActive: true,
    timeframe: '2024',
    role: ['Frontend Designer', 'Frontend Developer', 'Design Consultant'],
    // FactFinder and Algolia are listed as technologies in the brand data.
    tools: [
      ...getTools({
        names: ['Figma', 'Jira', 'Slack', 'Teams', 'Storyblok']
      }),
      ...getTechnologies({ names: ['FactFinder', 'Algolia'] }),
      ...getTools({
        names: [
          'WebStorm',
          'Craft',
          'NN/g',
          'Baymard Institute',
          'W3C',
          'GOV.UK',
          'Laws of UX'
        ]
      })
    ],
    technologies: getTechnologies({
      names: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS']
    }),
    previewImage: previewValueBooster
  },
  {
    title: 'Weinmann & Schanz',
    category: ['Ecommerce', 'B2C'],
    url: 'https://www.weinmann-schanz.de',
    isCurrent: true,
    isActive: true,
    description: [
      {
        text: 'At the core is a holistic, agent-assisted process: testing ideas in Figma and exporting them to all further touchpoints, such as the related project management and ticketing in Jira and the export to code.'
      },
      {
        text: 'The problem here is that the design system currently exists only in code. The solution: reverse engineering it from code into Figma to keep the redesign effort as low as possible.'
      },
      {
        text: 'The design system is translated into Figma by agents and then provided for ideation and prototyping. These designs can then be exported to Jira as well as to code.'
      }
    ],
    timeframe: 'October 2026',
    previewImage: previewWeinmannSchanz
  },
  {
    title: 'Trachten Angermaier',
    category: ['Ecommerce', 'B2C'],
    url: 'https://www.trachten-angermaier.de',
    isCurrent: true,
    isActive: false,
    description: [
      {
        text: 'The focus was the checkout. Three clear ordering flows had to be created: guest checkout, checkout with new registration and checkout as an already registered customer.'
      },
      {
        text: 'After some research it became clear that guest checkout had to be the most prominent option. We first had to convince the client of this, because the actual requirement was that more people should register.',
        links: [
          {
            label: 'some research',
            href: 'https://baymard.com/research-articles/make-guest-checkout-prominent'
          }
        ]
      },
      {
        text: 'But why? The real wish was that this would lead to more orders and better customer loyalty. At first, nobody thought about abandoned carts or users frustrated by unclear user guidance, pushy user registration or misunderstandings in the checkout flow.'
      }
    ],
    timeframe: 'October 2026 – December 2026',
    previewImage: previewAngermaier
  },
  {
    title: 'Trodat',
    category: ['B2B'],
    url: 'https://www.trodat.net',
    isCurrent: true,
    isActive: true,
    description: [
      {
        text: 'How can the design language and the design system be translated into code? A new format makes it possible: DESIGN.md files.',
        links: [
          {
            label: 'DESIGN.md',
            href: 'https://stitch.google.com/docs/design-md/overview'
          }
        ]
      },
      {
        text: 'They describe the design system for agents, but also for human review. They can also contain a change history, optionally added to the file, to keep track of what was changed, when and why. New changes can then be implemented in a more targeted way, with earlier hurdles taken into account right away.'
      },
      {
        text: 'And what happens to the behavior of components and whole flows? Either it goes straight into DESIGN.md as well, or a UX_PRINCIPLES.md file is created that explicitly records the behavior and patterns of the product.'
      },
      {
        text: 'These changes were needed for the agentic design of the PunchOut admin interface in ecommerce for Trodat. Prototyping and testing happen live in code.'
      }
    ],
    timeframe: 'September 2026',
    logo: <LogoTrodat id="projects-trodat" className="h-12 w-auto" />,
    notes: [
      {
        text: "Note: the admin UI for the PunchOut process is a Trodat-internal system and not available for public access – so I can't share screenshots."
      },
      {
        text: 'An example of a DESIGN.md file or a UX_PRINCIPLES.md file is linked.',
        links: [
          {
            label: 'DESIGN.md file',
            href: 'https://github.com/dominikrubroeder/portfolio/blob/80052494d65bcebdda3fff144fa56525e38c440f/DESIGN.md'
          },
          {
            label: 'UX_PRINCIPLES.md file',
            href: 'https://github.com/dominikrubroeder/portfolio/blob/80052494d65bcebdda3fff144fa56525e38c440f/UX_PRINCIPLES.md'
          }
        ]
      }
    ]
  },
  {
    title: 'sautershop',
    category: ['Headless', 'B2C', 'Ecommerce'],
    url: 'https://www.sautershop.de',
    isCurrent: false,
    isActive: false,
    description: [
      {
        text: 'A redesign, a headless system approach and a new CMS. The new tool landscape at sautershop brought quite a few changes.'
      },
      {
        text: 'The architecture became more modern and up to date, the marketing team can build and maintain landing pages and category pages on their own, and from an experience perspective the core of the project was editing content and commerce pages from one CMS.'
      },
      {
        text: 'In addition, a 3D configurator was conceived, which I supported as a consultant.',
        links: [
          {
            label: '3D configurator',
            href: 'https://www.sautershop.de/configurator/fraestisch/start'
          }
        ]
      }
    ],
    timeframe: 'December 2024 – February 2026',
    role: ['Frontend Developer'],
    tools: getTools({
      names: [
        'Figma',
        'WebStorm',
        'Shopware',
        'Storyblok',
        'Algolia',
        'Auth.js',
        'Jira',
        'Slack',
        'Teams',
        'GitLab',
        'Motion',
        'GitLab'
      ],
      sortBy: 'A-Z'
    }),
    technologies: getTechnologies({
      names: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS']
    }),
    previewImage: previewSautershop
  },
  {
    title: 'HD+',
    category: ['Headless', 'B2C', 'Ecommerce'],
    url: 'https://www.hd-plus.de',
    description: [
      {
        text: 'The HD+ brand identity had to become more visible in the shop, and the system landscape was reworked.'
      },
      {
        text: 'Activating or renewing HD+ is the core use case of the shop. So the hero area of the home page was tailored to it: visitors start with the different product types, which then lead to activation or renewal.'
      },
      {
        text: 'HD+ is not a classic ecommerce shop, but rather a marketing and campaign platform with a commerce character.'
      }
    ],
    isCurrent: false,
    isActive: false,
    timeframe: 'November 2023 – October 2024',
    role: ['Frontend Designer', 'Frontend Developer'],
    tools: getTools({
      names: [
        'Figma',
        'WebStorm',
        'Shopware',
        'Storyblok',
        'Algolia',
        'Auth.js',
        'Jira',
        'Slack',
        'Teams',
        'GitLab',
        'Motion',
        'GitLab'
      ],
      sortBy: 'A-Z'
    }),
    technologies: getTechnologies({
      names: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS']
    }),
    demoUrls: [
      { label: 'https://www.hd-plus.de', src: 'https://www.hd-plus.de' }
    ],
    previewImage: previewHdPlus
  },
  {
    title: 'Segmüller',
    category: ['Ecommerce', 'B2C'],
    url: 'https://www.segmueller.de',
    description: [
      {
        text: 'For the well-known Bavarian furniture store from Augsburg, I optimized the frontend with regard to usability, for example the responsive behavior on the product detail page, and extended the checkout flow with additional features.'
      }
    ],
    isCurrent: false,
    isActive: false,
    timeframe: 'September 2021 – October 2023',
    role: ['Frontend Developer'],
    tools: getTools({
      names: [
        'Storyblok',
        'Visual Studio Code',
        'Inkdrop',
        'Jira',
        'Teams',
        'Slack',
        'Figma',
        'GitLab'
      ],
      sortBy: 'A-Z'
    }),
    technologies: getTechnologies({
      names: ['Twig', 'HTML', 'CSS', 'JavaScript', 'Sass']
    }),
    demoUrls: [
      {
        label: 'https://www.segmueller.de',
        src: 'https://www.segmueller.de'
      }
    ],
    previewImage: previewSegmueller
  }
];

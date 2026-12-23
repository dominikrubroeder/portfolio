import { LogoMediawave, LogoTrodat } from '@/components/feature/logo';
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
    customer: 'mediawave',
    role: ['UX Engineer'],
    displayTitle: 'Designing an admin panel for AI agent workflows',
    category: ['AI', 'Agents'],
    isCurrent: true,
    isActive: false,
    timeframe: 'September 2026 – December 2026',
    logo: <LogoMediawave id="projects-ai-cockpit" className="h-10 w-auto" />,
    logoLink: {
      label: 'Open mediawave website in a new tab',
      href: 'https://www.mediawave.de'
    },
    description: [
      {
        text: 'The AI Cockpit gives customers a central place to work with all kinds of agents, such as product data, sales or consulting agents, tailored to their workflows.'
      },
      {
        text: 'I designed the interactions and layout that guide users through these services. The design challenge was to keep these interactions clear while making agent decisions understandable and traceable, even when the interface needs to present extensive information.'
      }
    ],
    tools: getTools({
      names: ['Claude', 'Codex', 'Figma', 'WebStorm', 'Slack', 'Jira', 'Teams']
    }),
    technologies: getTechnologies({
      names: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Base UI']
    })
  },
  {
    title: 'Value Booster Commerce OS',
    customer: 'mediawave',
    displayTitle: 'Designing a reusable B2B/B2C ecommerce design system',
    category: ['Headless', 'B2B', 'B2C', 'Ecommerce'],
    url: 'https://www.mediawave.de/accelerators',
    description: [
      {
        text: 'Value Booster Commerce OS aims to give new ecommerce projects a flexible starting point for redesigns and platform migrations.'
      },
      {
        text: 'I worked on establishing a tokenized design system and aligning design patterns with their code implementations. The system needed a scalable, themable architecture to support different customer requirements and adaptable brand identities across B2B and B2C projects.'
      }
    ],
    isCurrent: true,
    isActive: false,
    timeframe: '2024 – December 2026',
    role: ['Design Engineer'],
    // FactFinder and Algolia are listed as technologies in the brand data.
    tools: [
      ...getTools({
        names: ['Figma', 'Jira', 'Slack', 'Teams', 'Storyblok']
      }),
      ...getTechnologies({ names: ['FactFinder', 'Algolia'] }),
      ...getTools({ names: ['WebStorm', 'Craft'] })
    ],
    resources: getTools({
      names: ['NN/G', 'Baymard Institute', 'W3C', 'GOV.UK', 'Laws of UX']
    }),
    technologies: getTechnologies({
      names: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Radix UI']
    }),
    previewImage: previewValueBooster
  },
  {
    title: 'Weinmann & Schanz Online Store',
    customer: 'Weinmann & Schanz',
    role: ['UX Engineer'],
    displayTitle:
      'Enabling the customer to explore ideas with an AI-assisted design workflow',
    category: ['Ecommerce', 'B2C'],
    url: 'https://www.weinmann-schanz.de',
    isCurrent: true,
    isActive: false,
    description: [
      {
        text: 'At Weinmann & Schanz, the design system already lived in code. To try out new ideas, the team, including people without design background, needed those interface patterns in Figma instead of rebuilding them from scratch.'
      },
      {
        text: 'We worked on a workflow in which AI agents translated the system into Figma components. The goal was to let everyone take part, whatever their design experience, while the generated UI stayed on-brand and on-system.',
        links: [
          {
            label: 'a workflow',
            href: 'https://www.figma.com/resource-library/claude-code-for-designers/#what-you-can-use-claude-code-for-as-a-designer'
          }
        ]
      }
    ],
    timeframe: 'October 2026 – December 2026',
    tools: getTools({
      names: ['Claude', 'Codex', 'Figma', 'Jira', 'Confluence']
    }),
    technologies: getTechnologies({ names: ['React'] }),
    previewImage: previewWeinmannSchanz
  },
  {
    title: 'Trachten Angermaier Online Store',
    customer: 'Trachten Angermaier',
    role: ['UX Engineer'],
    displayTitle: 'Making guest checkout the primary ordering option',
    category: ['Ecommerce', 'B2C'],
    url: 'https://www.trachten-angermaier.de',
    isCurrent: true,
    isActive: false,
    description: [
      {
        text: 'Trachten Angermaier wanted to encourage more customers to register during checkout. The challenge was to support that ambition while keeping ordering straightforward for customers who wanted to shop without an account.'
      },
      {
        text: 'I worked on three checkout paths for guests, new customers and returning customers. Research from Baymard Institute supported making guest checkout the most prominent option.',
        links: [
          {
            label: 'Baymard Institute',
            href: 'https://baymard.com/research-articles/make-guest-checkout-prominent'
          }
        ]
      },
      {
        text: 'We used that evidence to explain the recommendation to the client and address the risk of customers overlooking the guest option and came to an approved solution.'
      }
    ],
    timeframe: 'October 2026 – December 2026',
    tools: getTools({ names: ['Shopware', 'Claude', 'Codex', 'WebStorm'] }),
    previewImage: previewAngermaier
  },
  {
    title: 'Trodat PunchOut admin',
    customer: 'Trodat',
    role: ['UX Engineer'],
    displayTitle: 'Documenting the design system for AI agents',
    category: ['B2B'],
    url: 'https://www.trodat.net',
    isCurrent: true,
    isActive: false,
    description: [
      {
        text: 'The question of this project was how we leverage agents to build Trodat’s new internal PunchOut ecommerce admin interface. The design system needed to be ready for generative UI, so I described its design language in a DESIGN.md file that AI agents can use and people can review.',
        links: [
          {
            label: 'DESIGN.md',
            href: 'https://stitch.google.com/docs/design-md/overview'
          }
        ]
      },
      {
        text: 'Component behavior and user flow principles sit in their own UX_PRINCIPLES.md.'
      },
      {
        text: 'Future changes then share one reference for visual patterns and interaction behavior, and a change history can record why earlier design decisions were made.'
      }
    ],
    timeframe: 'September 2026 – December 2026',
    tools: getTools({
      names: ['Claude', 'Codex', 'WebStorm', 'Jira', 'Confluence', 'Slack']
    }),
    technologies: getTechnologies({
      names: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Base UI']
    }),
    logo: <LogoTrodat id="projects-trodat" className="h-12 w-auto" />,
    notes: [
      {
        text: 'Note: the admin interface is not public, so I can’t share screenshots. For exemplary agent documents, see DESIGN.md and UX_PRINCIPLES.md files.',
        links: [
          {
            label: 'DESIGN.md',
            href: 'https://github.com/dominikrubroeder/portfolio/blob/80052494d65bcebdda3fff144fa56525e38c440f/DESIGN.md'
          },
          {
            label: 'UX_PRINCIPLES.md',
            href: 'https://github.com/dominikrubroeder/portfolio/blob/80052494d65bcebdda3fff144fa56525e38c440f/UX_PRINCIPLES.md'
          }
        ]
      }
    ]
  },
  {
    title: 'sautershop Online Store',
    customer: 'sautershop',
    displayTitle: 'Building a component system for Storyblok',
    category: ['Headless', 'B2C', 'Ecommerce'],
    url: 'https://www.sautershop.de',
    isCurrent: false,
    isActive: false,
    description: [
      {
        text: 'The sautershop redesign introduced a headless architecture and a new content management system.'
      },
      {
        text: 'My task was to design and implement a component system that fits well into Storyblok and drives the shop UI in general – so the marketing team can build and maintain landing, product and category pages on their own.'
      },
      {
        text: 'I also supported the conception of a 3D configurator as a design consultant.',
        links: [
          {
            label: '3D configurator',
            href: 'https://www.sautershop.de/configurator/fraestisch/start'
          }
        ]
      }
    ],
    timeframe: 'December 2024 – February 2026',
    role: ['UX Engineer'],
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
    title: 'HD+ Experience Platform',
    customer: 'HD+',
    displayTitle:
      'Redesigning and replatforming the German TV commerce experience',
    category: ['Headless', 'B2C', 'Ecommerce'],
    url: 'https://www.hd-plus.de',
    description: [
      {
        text: 'Customers visit the HD+ shop to activate or renew their TV services. The redesign needed to make these paths easier to identify while bringing the HD+ brand identity more clearly into the experience.'
      },
      {
        text: 'I worked on the storefront design and the CMS component system. The homepage hero was especially tailored around the main product types, guiding visitors toward the primary activation or renewal paths.'
      },
      {
        text: 'The resulting commerce experience was shaped around HD+ marketing campaigns and service activation.'
      }
    ],
    isCurrent: false,
    isActive: false,
    timeframe: 'November 2023 – October 2024',
    role: ['Design Engineer'],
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
    title: 'Segmüller Online Store',
    customer: 'Segmüller',
    displayTitle: 'Improving responsive ecommerce pages and checkout',
    category: ['Ecommerce', 'B2C'],
    url: 'https://www.segmueller.de',
    description: [
      {
        text: 'At Segmüller, I worked as a Frontend Engineer on the usability of the furniture retailer’s ecommerce storefront.'
      },
      {
        text: 'My work included improving how product detail pages adapt across screen sizes and extending the checkout flow with additional features.'
      }
    ],
    isCurrent: false,
    isActive: false,
    timeframe: 'September 2021 – October 2023',
    role: ['Frontend Engineer'],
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

export type Skill = {
  name: string;
  /** What the skill does. */
  description: string;
  /** The skill's folder on GitHub. Omitted while the skill is not published. */
  href?: string;
};

const source = (name: string) =>
  `https://github.com/dominikrubroeder/skills/tree/main/${name}`;

const skills: Skill[] = [
  {
    name: 'ux-audit',
    description:
      'Audit or search an existing UX context for improvement opportunities. Provide 3-5 findings per round.',
    href: source('ux-audit')
  },
  {
    name: 'ux-explore',
    description:
      'Explore 3-5 variations on a given UX context. Generate screens, user flows or principles and reason them.',
    href: source('ux-explore')
  },
  {
    name: 'ux-spec',
    description: 'Write an implementation specification for your UX proposal.',
    href: source('ux-spec')
  },
  {
    name: 'ux-storytelling',
    description: 'Write your UX proposal with narrative novelist charm.',
    href: source('ux-storytelling')
  },
  {
    name: 'ux-reasoning',
    description:
      'Apply reasoning to a given UX context and link it to respective sources and study providers.',
    href: source('ux-reasoning')
  }
];

/** Custom agent skills. One source for the home page, `/agent-view` and `/api/introduction`. */
export const getSkills = (): Skill[] => skills;

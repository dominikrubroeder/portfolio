export type DesignPrincipleId =
  | 'context'
  | 'system'
  | 'problem'
  | 'business'
  | 'sustainable'
  | 'experience'
  | 'purpose';

export type DesignPrinciple = {
  id: DesignPrincipleId;
  /** The principle as a short imperative: "Design in context". */
  title: string;
  /** What it asks for, written to follow the title after a dash. */
  description: string;
  /** Short phrase for a `Term` tooltip where the principle appears inline. */
  hint?: string;
};

type DesignPrincipleCopy = Omit<DesignPrinciple, 'id'>;

const designPrincipleIds: DesignPrincipleId[] = [
  'context',
  'purpose',
  'system',
  'problem',
  'business',
  'sustainable',
  'experience'
];

const copy: Record<DesignPrincipleId, DesignPrincipleCopy> = {
  context: {
    title: 'Design in context',
    description:
      'of the people, of the environment, of the brand. For whom is the design intended? Where does it happen? In which brand context are we designing?',
    hint: 'For whom is the design intended? In which environment is it intended? In which brand context are we designing?'
  },
  system: {
    title: 'Design in system',
    description:
      'streamline principles, workflows, components as close as possible for one cohesive ecosystem'
  },
  problem: {
    title: 'Design problem-focused',
    description:
      "know the problem you're solving, it is the root problem to be solved, not its symptoms"
  },
  business: {
    title: 'Design business-aware',
    description:
      'cover business cases the company and its users are about, to root your design in an economically supported background'
  },
  sustainable: {
    title: 'Design sustainable',
    description:
      'make maintainable systems that are documented, reusable, upgradable, durable and efficient',
    hint: 'Is the system maintainable, documented, upgradable, testable, verifiable, durable and efficient?'
  },
  experience: {
    title: 'Design the experience',
    description:
      'make it enjoyable, with a satisfying, pleasurable ease of use, think about the product as a holistic whole'
  },
  purpose: {
    title: 'Design purposive',
    description: 'serve a clear goal, action or specific intent',
    hint: 'Does it fulfil a clear goal, purpose or specific intent?'
  }
};

/**
 * The seven core design principles. One source for the home page, `/agent-view`,
 * `/api/introduction` and the inline term hints. DESIGN.md §1.1 and
 * UX_PRINCIPLES.md describe how they apply to a UI decision.
 */
export const getDesignPrinciples = (): DesignPrinciple[] =>
  designPrincipleIds.map((id) => ({ id, ...copy[id] }));

export const getDesignPrinciple = (id: DesignPrincipleId): DesignPrinciple => {
  const principle = getDesignPrinciples().find((item) => item.id === id);

  if (!principle) throw new Error(`Unknown design principle: ${id}`);

  return principle;
};

/** The hint of a principle for a `Term` tooltip. */
export const getDesignPrincipleHint = (id: DesignPrincipleId): string =>
  getDesignPrinciple(id).hint ?? getDesignPrincipleText(getDesignPrinciple(id));

/** Title and description as one line: "Design in context — of the environment, …". */
export const getDesignPrincipleText = ({
  title,
  description
}: DesignPrinciple): string => `${title} — ${description}`;

export const toDesignPrincipleApi = ({
  id,
  title,
  description
}: DesignPrinciple) => ({ id, title, description });

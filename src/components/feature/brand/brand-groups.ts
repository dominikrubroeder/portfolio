import type { Brand } from './brand-types';

/** Groups without the brands already shown in the main list; emptied groups drop out. */
export const getOtherBrandGroups = <T extends { children: Brand[] }>(
  groups: T[],
  shown: Brand[]
): T[] => {
  const shownNames = new Set(shown.map(({ name }) => name));

  return groups
    .map((group) => ({
      ...group,
      children: group.children.filter(({ name }) => !shownNames.has(name))
    }))
    .filter(({ children }) => children.length > 0);
};

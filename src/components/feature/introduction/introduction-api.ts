import { toBrandApi, toBrandGroupsApi } from '@/components/feature/brand';
import {
  getDesignPrinciples,
  toDesignPrincipleApi
} from '@/components/feature/design-principles';
import {
  mainTechnologies,
  moreTechnologies
} from '@/components/feature/technologies';
import { mainTools, moreTools } from '@/components/feature/tools';

import { getAboutMe } from './introduction-about-me';
import { getIntroductionStatements } from './introduction-content';

import type { Locale } from 'next-intl';

export function buildIntroductionApi(locale: Locale) {
  return {
    statements: getIntroductionStatements(locale),
    aboutMe: getAboutMe(locale),
    principles: getDesignPrinciples(locale).map(toDesignPrincipleApi),
    tools: {
      main: mainTools.map(toBrandApi),
      groups: toBrandGroupsApi(moreTools, locale)
    },
    technologies: {
      main: mainTechnologies.map(toBrandApi),
      groups: toBrandGroupsApi(moreTechnologies, locale)
    }
  };
}

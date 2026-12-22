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

export function buildIntroductionApi() {
  return {
    statements: getIntroductionStatements(),
    aboutMe: getAboutMe(),
    principles: getDesignPrinciples().map(toDesignPrincipleApi),
    tools: {
      main: mainTools.map(toBrandApi),
      groups: toBrandGroupsApi(moreTools)
    },
    technologies: {
      main: mainTechnologies.map(toBrandApi),
      groups: toBrandGroupsApi(moreTechnologies)
    }
  };
}

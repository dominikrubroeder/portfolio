import { toBrandApi } from '@/components/feature/brand';
import { getSkills } from '@/components/feature/skills';

import { absoluteUrl } from '@/lib/routing';

import {
  getProjectsHeroBlockquote,
  HERO_PROJECT_TITLE
} from './selected-works-content';
import { projects } from './selected-works-data';
import { getParagraphsText } from './selected-works-helper';

import type { Project, ProjectResponsibility } from './selected-works-types';

type ResponsibilityApi = {
  text: string;
  link?: { label: string; href: string };
  items?: ResponsibilityApi[];
};

const toResponsibilityApi = (
  responsibility: ProjectResponsibility
): ResponsibilityApi =>
  typeof responsibility === 'string'
    ? { text: responsibility }
    : {
        text: responsibility.text,
        ...(responsibility.link && { link: responsibility.link }),
        ...(responsibility.items?.length && {
          items: responsibility.items.map(toResponsibilityApi)
        })
      };

// The logo is a React node and stays out; the preview image becomes a URL.
const toProjectApi = (project: Project) => ({
  title: project.title,
  featured: project.title === HERO_PROJECT_TITLE,
  category: project.category,
  ...(project.url && { url: project.url }),
  isCurrent: project.isCurrent,
  isActive: project.isActive,
  description: getParagraphsText(project.description),
  ...(project.description?.some(({ links }) => links?.length) && {
    descriptionLinks: project.description.flatMap(({ links }) => links ?? [])
  }),
  ...(project.timeframe && { timeframe: project.timeframe }),
  ...(project.role && { role: project.role }),
  responsibilities: (project.responsibilities ?? []).map(toResponsibilityApi),
  tools: (project.tools ?? []).map(toBrandApi),
  technologies: (project.technologies ?? []).map(toBrandApi),
  ...(project.demoUrls?.length && { demoUrls: project.demoUrls }),
  ...(project.previewImage && {
    previewImage: absoluteUrl(encodeURI(project.previewImage.src))
  }),
  ...(project.notes && { notes: getParagraphsText(project.notes) }),
  ...(project.notes?.some(({ links }) => links?.length) && {
    notesLinks: project.notes.flatMap(({ links }) => links ?? [])
  })
});

export function buildSelectedWorksApi() {
  const hero = projects.filter(
    (project) => project.title === HERO_PROJECT_TITLE
  );
  const others = projects.filter(
    (project) => project.title !== HERO_PROJECT_TITLE
  );

  return {
    intro: getProjectsHeroBlockquote(),
    projects: [...hero, ...others].map(toProjectApi),
    skills: getSkills().map(({ name, description, href }) => ({
      name,
      description,
      href
    }))
  };
}

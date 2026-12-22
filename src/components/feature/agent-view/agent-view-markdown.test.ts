import { describe, expect, it } from 'vitest';

import { getDesignPrinciples } from '@/components/feature/design-principles';
import { footerCertifications } from '@/components/feature/footer';
import {
  getAboutMe,
  getIntroductionStatements
} from '@/components/feature/introduction';
import {
  getProjectsHeroBlockquote,
  projects
} from '@/components/feature/selected-works';
import {
  mainTechnologies,
  moreTechnologies
} from '@/components/feature/technologies';
import { mainTools, moreTools } from '@/components/feature/tools';

import { buildAgentViewMarkdown } from './agent-view-markdown';

const sections = ['Introduction', 'Selected works', 'Certifications'];

describe('buildAgentViewMarkdown', () => {
  const markdown = buildAgentViewMarkdown();
  const lines = markdown.split('\n');
  const [introductionHeading, selectedWorksHeading, certificationsHeading] =
    sections;

  const headings = lines
    .filter((line) => /^#{1,6} /.test(line))
    .map((line) => ({
      level: line.indexOf(' '),
      text: line.slice(line.indexOf(' ') + 1)
    }));

  it('has one h1 and the h2 sections in order', () => {
    expect(headings.filter(({ level }) => level === 1)).toHaveLength(1);
    expect(
      headings.filter(({ level }) => level === 2).map(({ text }) => text)
    ).toEqual(sections);
  });

  it('never skips a heading level', () => {
    headings.forEach(({ level }, index) => {
      if (index === 0) return;
      expect(level).toBeLessThanOrEqual(headings[index - 1].level + 1);
    });
  });

  it('puts the identity and profile links before the introduction', () => {
    const introduction = markdown.indexOf(`## ${introductionHeading}`);

    expect(markdown.indexOf('# Dominik Rubröder, UX Engineer')).toBe(0);
    expect(markdown.indexOf('[GitHub]')).toBeLessThan(introduction);
    expect(markdown.indexOf('[LinkedIn]')).toBeLessThan(introduction);
    expect(markdown.slice(0, introduction).split('[GitHub]')).toHaveLength(2);
  });

  it('links back to the site', () => {
    expect(markdown).toMatch(/\[Back to the site\]\(https?:\/\/[^/]+\/\)/);
  });

  it('shows the statements in order, the first one being the page heading', () => {
    const positions = getIntroductionStatements().map((statement) =>
      markdown.indexOf(`### ${statement.text}`)
    );

    expect(positions[0]).toBeGreaterThan(
      markdown.indexOf(`## ${introductionHeading}`)
    );
    positions.forEach((position, index) => {
      expect(position).toBeGreaterThan(-1);
      if (index > 0) expect(position).toBeGreaterThan(positions[index - 1]);
    });
  });

  it('shows the USP between the first statement and the about me copy', () => {
    const [hero] = getIntroductionStatements();
    const usp = (hero.usp ?? []).flatMap((paragraph) =>
      typeof paragraph !== 'string' && 'text' in paragraph
        ? [paragraph.text]
        : []
    );

    expect(usp).toHaveLength(1);
    expect(markdown.indexOf(usp[0])).toBeGreaterThan(
      markdown.indexOf(`### ${hero.text}`)
    );
    expect(markdown.indexOf(usp[0])).toBeLessThan(
      markdown.indexOf('### About me')
    );
  });

  it('lists the about me copy and the principles in page order', () => {
    const [first] = getAboutMe().flatMap((paragraph) =>
      typeof paragraph !== 'string' && 'list' in paragraph ? paragraph.list : []
    );
    const [principle] = getDesignPrinciples();
    const [hero, second, third] = getIntroductionStatements();
    const positions = [
      `### ${hero.text}`,
      `- ${first}`,
      `### ${second.text}`,
      principle.title,
      `### ${third.text}`
    ].map((part) => markdown.indexOf(part));

    expect(positions).not.toContain(-1);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(markdown).toContain('> ');
  });

  it('lists the introduction before projects, projects in data order', () => {
    const selectedWorksAt = markdown.indexOf(`## ${selectedWorksHeading}`);

    expect(markdown.indexOf(`## ${introductionHeading}`)).toBeLessThan(
      selectedWorksAt
    );
    for (const paragraph of getProjectsHeroBlockquote()) {
      expect(markdown).toContain(`\n> ${paragraph}\n`);
    }

    const positions = projects.map(({ title }) =>
      markdown.indexOf(`#### ${title}\n`)
    );
    expect(positions).toEqual([...positions].sort((a, b) => a - b));

    projects.forEach((project) => {
      expect(markdown.indexOf(`### ${project.title}`)).toBeGreaterThan(
        selectedWorksAt
      );
      if (project.url) expect(markdown).toContain(`(${project.url})`);
    });
  });

  it('includes every tool and technology group', () => {
    [...moreTools, ...moreTechnologies].forEach(({ group }) => {
      expect(markdown).toContain(`#### ${group}`);
    });
  });

  it('lists each main tool and technology only once', () => {
    const introduction = markdown.slice(
      0,
      markdown.indexOf(`## ${selectedWorksHeading}`)
    );

    [...mainTools, ...mainTechnologies].forEach(({ name, href }) => {
      expect(introduction.split(`[${name}](${href})`)).toHaveLength(2);
    });
  });

  it('ends with the certifications, once, with absolute links', () => {
    const certifications = markdown.slice(
      markdown.indexOf(`## ${certificationsHeading}`)
    );

    footerCertifications.forEach(({ name }) => {
      expect(certifications).toContain(`[${name}](http`);
    });
  });

  it('emits no HTML, images or tech-stack credits', () => {
    expect(markdown).not.toMatch(/<[a-z/]/i);
    expect(markdown).not.toContain('![');
    expect(markdown).not.toContain('Next.js 16');
  });

  it('emits no blank placeholders and one trailing newline', () => {
    expect(markdown).not.toMatch(/undefined|null/);
    expect(markdown).not.toMatch(/\n{3,}/);
    expect(markdown.endsWith('\n')).toBe(true);
    expect(markdown.endsWith('\n\n')).toBe(false);
  });
});

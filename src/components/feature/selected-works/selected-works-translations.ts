import { projects } from './selected-works-data';

import type { Project, ProjectResponsibility } from './selected-works-types';
import type { Locale } from 'next-intl';

type ProjectTranslation = {
  description?: string;
  timeframe?: string;
  responsibilities?: ProjectResponsibility[];
  notes?: string;
};

/**
 * The project data in `selected-works-data.tsx` holds the structure (logos,
 * tools, links) and the English copy. Other languages override only the copy
 * fields here, by project title. Names, roles and categories stay as they are.
 */
export const translations: Partial<
  Record<Locale, Record<string, ProjectTranslation>>
> = {
  de: {
    'Weinmann & Schanz': {
      description:
        'Führender deutscher Großhändler für das Handwerk in den Bereichen Sanitär, Heizung und Klima (SHK) sowie Werkzeuge und Installationstechnik',
      timeframe: 'Okt. 2026',
      responsibilities: [
        'Einen agentenbasierten Workflow für Design-System-Aufbau und Prototyping planen: Den Kunden befähigen, mit Claude Code, Codex oder dem nativen Figma-KI-Assistenten Ideen zu entwickeln und mit seiner eigenen UI in Figma zu prototypen',
        {
          text: 'Diesen Prozess aus zwei Perspektiven betrachten:',
          items: [
            'Das Design System von Grund auf aufbauen',
            'Das Design System aus einer bestehenden Codebasis aufbauen – per Reverse Engineering von Code nach Figma'
          ]
        }
      ]
    },
    'Trachten Angermaier': {
      description: 'Traditionelle bayerische Trachten seit 1948',
      timeframe: 'Okt. 2026',
      responsibilities: [
        'Den Checkout-Flow in drei klare Checkout-Optionen neu strukturieren: Gast-Checkout, Checkout mit neuer Kontoerstellung und Checkout mit Konto-Login',
        'Den Gast-Checkout zur auffälligsten Option machen, um Checkout-Abbrüche zu senken'
      ]
    },
    Trodat: {
      description: 'Stempel und Kennzeichnungslösungen',
      timeframe: 'Sept. 2026',
      responsibilities: [
        'Eine Admin-UI für den PunchOut-Integrationsprozess mit spec-driven Engineering bauen',
        'Ein `DESIGN.md`-Datei-Konzept etablieren: KI-Agenten bei generativer UI zur Nutzung des Design Systems und zur Designsprache der gesamten App anleiten. Designentscheidungen für Menschen und Agenten automatisch dokumentieren, dazu ein Entscheidungslog der Historie, damit die Umsetzung nachvollziehbar bleibt',
        'Ein `UX_PRINCIPLES.md`-Datei-Konzept etablieren: KI-Agenten bei generativer UI darin anleiten, das Verhalten der gesamten App zu vereinheitlichen. Diese Prinzipien automatisch dokumentieren, damit sie app-weit verfügbar sind'
      ],
      notes:
        'Hinweis: Die Admin-UI für den PunchOut-Prozess ist ein Trodat-internes System und nicht öffentlich zugänglich – deshalb kann ich keine Screenshots davon zeigen'
    },
    Uvex: {
      description:
        '„Protecting People“ – Die Mission der Marke Uvex mit ihrer Vision und ihren Produkten',
      timeframe: '2025 – Mai 2026',
      responsibilities: [
        'Ein neues CMS-Komponentensystem in Storyblok planen und umsetzen'
      ]
    },
    sautershop: {
      description:
        'Hochwertige Holzbearbeitungswerkzeuge und Zubehör für DIY-Projekte',
      timeframe: '2024 – Feb. 2026',
      responsibilities: [
        'Beratung beim Design eines 3D-Konfigurators in Figma',
        'Das Headless-Frontend in Next.js mit Shopware, Storyblok, Meilisearch und React Instant Search bauen'
      ]
    },
    'Value Booster': {
      description: 'Das Commerce OS – bereit für die Zukunft mit KI-Agenten',
      responsibilities: [
        'Das CMS-Komponentensystem in Storyblok aufbauen und pflegen',
        'Das Design System in Figma aufbauen und pflegen',
        'Das Headless-Frontend in Next.js bauen und zusammensetzen',
        'Feature-Konzepte und UI-Prototypen für Projekt-Pitches entwerfen und präsentieren',
        'Agent-Fokus: Die Design- und Engineering-Prozesse für die Auslieferung generativer UI etablieren'
      ]
    },
    'HD+': {
      description:
        'Fernsehen in HD – per Satellit oder Internet (IP), auf dem TV und Smartphone',
      responsibilities: [
        'Die Benutzeroberfläche in Figma gestalten und bauen',
        'Das Headless-Frontend in Next.js mit Shopware, Storyblok, Meilisearch und React Instant Search bauen'
      ]
    },
    Segmüller: {
      description:
        'Bekanntes Einrichtungshaus für Wohnen und Möbel in Augsburg (Deutschland)',
      responsibilities: ['Frontend-Features in Twig und SCSS bauen']
    },
    'alles.auto Service Portal': {
      description: 'Service-Plattform für Autos',
      responsibilities: ['Frontend-Features mit React bauen']
    },
    Locaboo: {
      description: 'Buchungsplattform für Locations in Städten und Gemeinden',
      responsibilities: [
        'Printmedien und Ressourcen für die Marke Locaboo in Adobe Illustrator, Adobe Photoshop und Adobe InDesign erstellen',
        'Mit dem CMS Contenido arbeiten'
      ]
    },
    Welleat: {
      description: 'Gesunde Nahrungsergänzungsmittel',
      responsibilities: [
        'Die Benutzeroberfläche in Adobe XD und Photoshop gestalten',
        'Das Frontend in Twig und SCSS mit Shopware 5 bauen'
      ]
    },
    Variasophia: {
      description: 'Traditionelle bayerische Trachten',
      responsibilities: [
        {
          text: 'Einen „Dirndl“-Konfigurator gestalten',
          link: {
            label: 'Dirndl',
            href: 'https://variasophia.de/dirndl-karussell'
          }
        },
        'Die Benutzeroberfläche in Twig und SCSS mit Shopware 5 bauen'
      ]
    }
  }
};

const cache = new Map<Locale, Project[]>();

/** The projects with their copy in `locale`; fields without a translation keep the English copy. */
export function getProjects(locale: Locale): Project[] {
  const cached = cache.get(locale);

  if (cached) return cached;

  const localized = projects.map((project) => ({
    ...project,
    ...translations[locale]?.[project.title]
  }));

  cache.set(locale, localized);

  return localized;
}

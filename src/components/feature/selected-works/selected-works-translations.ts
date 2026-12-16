import { projects } from './selected-works-data';

import type {
  Project,
  ProjectParagraph,
  ProjectResponsibility
} from './selected-works-types';
import type { Locale } from 'next-intl';

type ProjectTranslation = {
  description?: ProjectParagraph[];
  timeframe?: string;
  responsibilities?: ProjectResponsibility[];
  notes?: ProjectParagraph[];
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
    'AI Cockpit': {
      timeframe: 'September 2026',
      description: [
        {
          text: 'Das Zeitalter der Agenten ist da. Und mit ihm ihre Services, beispielsweise Agenten für individuelle Workflow-Szenarien, die einem oft kundenspezifischen Zweck dienen. Das AI Cockpit ist die Steuerzentrale für diese Services.'
        },
        {
          text: 'Im Cockpit gestalte ich Flows, in denen Nutzer mit Produkt-, Sales- oder Beratungsagenten arbeiten.'
        },
        {
          text: 'Ein weiterer großer Fokus ist ein ganzheitlicher Workflow: Der Kunde legt eine Idee mit spezifischem Kundenkontext an, und der Agent liefert passend zur Anfrage Vorschläge, um diese Idee zu untersuchen.'
        },
        {
          text: 'Die übergreifende Aufgabe ist es, Nutzerführung, Begründung und Nachvollziehbarkeit der Agentenentscheidungen zu wahren und die Oberfläche trotz vieler dargestellter Informationen klar zu halten.'
        }
      ]
    },
    'Weinmann & Schanz': {
      description: [
        {
          text: 'Der Kern ist ein ganzheitlicher, Agenten-unterstützter Prozess: Das Testen von Ideen in Figma und der Export in alle weiteren Touchpoints, wie beispielsweise das entsprechende Projektmanagement und Ticketing in Jira und der Export in Code.'
        },
        {
          text: 'Hierbei ist das Problem, dass das Design System aktuell nur im Code existiert. Die Lösung: Reverse Engineering aus dem Code in Figma, um den Neugestaltungsaufwand so gering wie möglich zu halten.'
        },
        {
          text: 'Das Design System wird agentenbasiert in Figma übersetzt und anschließend für Ideation und Prototyping bereitgestellt. Anschließend können diese Entwürfe sowohl in Jira als auch in den Code exportiert werden.'
        }
      ],
      timeframe: 'Oktober 2026'
    },
    'Trachten Angermaier': {
      description: [
        {
          text: 'Im Fokus war der Checkout. Drei klare Bestellabläufe mussten erstellt werden: Gast-Checkout, Checkout mit neuer Registrierung und der Checkout als bereits registrierter Kunde.'
        },
        {
          text: 'Nach einer Recherche wurde klar, dass der Gast-Checkout die prominenteste Option sein musste, dafür mussten wir die Kundin erst überzeugen, denn ihre Anforderung war eigentlich, dass sich mehr Leute registrieren sollen.',
          links: [
            {
              label: 'einer Recherche',
              href: 'https://baymard.com/research-articles/make-guest-checkout-prominent'
            }
          ]
        },
        {
          text: 'Aber warum? Der Wunsch war eigentlich, dass dadurch ein erhöhtes Bestellaufkommen entsteht und eine bessere Kundenbindung. An Warenkorbabbrüche oder frustrierte Nutzer durch unklare Benutzerführung, gedrängte Nutzerregistrierung oder Missverständnisse im Checkout-Flow wurde zuerst nicht gedacht.'
        }
      ],
      timeframe: 'Oktober 2026 – Dezember 2026'
    },
    Trodat: {
      description: [
        {
          text: "Wie gelingt es, die Designsprache und das Design System in Code zu übersetzen? Ein neues Format macht's möglich: DESIGN.md-Dateien.",
          links: [
            {
              label: 'DESIGN.md-Dateien',
              href: 'https://stitch.google.com/docs/design-md/overview'
            }
          ]
        },
        {
          text: 'Sie beschreiben das Design System für Agenten, aber auch für die menschliche Überprüfung. Zudem beinhalten sie auch eine Änderungshistorie, welche optional der Datei hinzugefügt werden kann, um im Blick zu behalten, was, wann und wieso geändert worden ist. Neue Änderungen können dann noch zielgerichteter implementiert und alte Hürden gleich beachtet werden.'
        },
        {
          text: 'Was passiert zudem mit dem Verhalten von Komponenten und ganzen Flows? Entweder man packt sie direkt mit in DESIGN.md oder alternativ wird eine UX_PRINCIPLES.md-Datei erstellt, die explizit das Verhalten und Muster des Produkts festhält.'
        },
        {
          text: 'Benötigt wurden diese Änderungen für die agentische Gestaltung der PunchOut-Admin-Oberfläche im E-Commerce-Bereich für Trodat. Das Prototyping und Testing findet live im Code statt.'
        }
      ],
      timeframe: 'September 2026',
      notes: [
        {
          text: 'Hinweis: Die Admin-UI für den PunchOut-Prozess ist ein Trodat-internes System und nicht öffentlich zugänglich – daher kann ich keine Screenshots zeigen.'
        },
        {
          text: 'Ein Beispiel für eine DESIGN.md-Datei oder eine UX_PRINCIPLES.md-Datei ist verlinkt.',
          links: [
            {
              label: 'DESIGN.md-Datei',
              href: 'https://github.com/dominikrubroeder/portfolio/blob/80052494d65bcebdda3fff144fa56525e38c440f/DESIGN.md'
            },
            {
              label: 'UX_PRINCIPLES.md-Datei',
              href: 'https://github.com/dominikrubroeder/portfolio/blob/80052494d65bcebdda3fff144fa56525e38c440f/UX_PRINCIPLES.md'
            }
          ]
        }
      ]
    },
    sautershop: {
      description: [
        {
          text: 'Ein Redesign, ein Headless-Systemansatz und ein neues CMS. Die neue Toollandschaft bei sautershop hat einiges an Änderung mit sich gebracht.'
        },
        {
          text: 'Die Architektur wurde moderner und zeitgemäßer gemacht, das Marketing Team kann Landingpages und Kategorieseiten eigenständig pflegen und aufbauen und im Kern des Projektes stand aus Experience Sicht die Bearbeitung von Content- und Commerceseiten aus einem CMS heraus.'
        },
        {
          text: 'Zusätzlich wurde ein 3D-Konfigurator konzipiert, bei dem ich beratend zur Seite stand.',
          links: [
            {
              label: '3D-Konfigurator',
              href: 'https://www.sautershop.de/configurator/fraestisch/start'
            }
          ]
        }
      ],
      timeframe: 'Dezember 2024 – Februar 2026'
    },
    'Value Booster Commerce OS': {
      description: [
        {
          text: 'Das Design System wurde von Grund auf neu aufgebaut. Besonders wichtig waren hier die Angleichung von Design- und Code-Mustern und eine skalierbare Architektur.'
        },
        {
          text: 'Ziel des Projektes ist es, einen B2B- und B2C-Blueprint für die E-Commerce-Branche aufzubauen: Neue Kundenprojekte starten mit einer flexiblen Einstiegslösung und einem anpassbaren Markenerscheinungsbild für ein Redesign oder Replatforming des Auftritts.'
        }
      ]
    },
    'HD+': {
      timeframe: 'November 2023 – Oktober 2024',
      description: [
        {
          text: 'Die Markenidentität HD+ musste im Shop sichtbarer werden und die Systemlandschaft wurde überarbeitet.'
        },
        {
          text: 'Die „Aktivierung“ oder „Verlängerung“ von HD+ ist der Kern-Use-Case des Shops. Daher wurde der Hero-Bereich auf der Startseite darauf zugeschnitten: Der Einstieg über die verschiedenen Produkttypen leitet anschließend zur Aktivierung oder Verlängerung.'
        },
        {
          text: 'Dabei ist HD+ kein klassischer E-Commerce-Shop, sondern vielmehr eine Marketing- und Kampagnenplattform mit Commerce-Charakter.'
        }
      ]
    },
    Segmüller: {
      timeframe: 'September 2021 – Oktober 2023',
      description: [
        {
          text: 'Beim bekannten bayerischen Möbelhaus aus Augsburg habe ich das Frontend in Hinsicht auf die Benutzerfreundlichkeit optimiert, beispielsweise das responsive Verhalten auf der Produktdetailseite und den Checkout-Flow durch weitere Funktionen ergänzt.'
        }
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

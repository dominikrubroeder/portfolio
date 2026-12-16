# UX_PRINCIPLES.md

How the portfolio **behaves**: recurring principles, component behavior and interaction patterns. For how it **looks**,
see [DESIGN.md](./DESIGN.md).

> Describes current behavior in code. When behavior changes, update this file in the same change.

## 1. Principles

The seven core design principles (purpose, context, system, problem, business, sustainable, experience) come first; see [DESIGN.md §1.1](./DESIGN.md#11-core-design-principles). The principles below apply them to behavior.

1. **Content first, chrome second.** The reading column, statements and project work lead. Controls stay small and
   peripheral.
2. **One clear next step.** Each view has one dominant action. Home: "Selected works" (the hero actions below the first statement). Project cards:
   "View <project>".
3. **The visitor is in control.** The theme and accent color are user choices, remembered and
   never forced. Respect OS preferences by default (`system`, reduced motion).
4. **Instant feedback.** Every hover, press and toggle reacts visibly in ≤ 300 ms. State changes apply immediately —
   no "Save" step.
5. **Progressive disclosure.** Show the summary; put depth in drawers (tools, technologies, education, UX)
   or external links (projects).
6. **Predictable and consistent.** Same component = same behavior everywhere. Same words for same things.
7. **No surprises.** No auto-opening overlays, no scroll hijacking, no unexpected new tabs for internal navigation, no
   sound.
8. **Delight with restraint.** Playful moments (intro phrases, typewriter) are short, skippable or optional,
   and never block content.
9. **Accessible for everyone.** Keyboard, screen reader, touch, reduced motion, light/dark, and 90–110 % text scale all
   work equally.
10. **Mobile is a first-class layout.** Same hierarchy, re-arranged: bottom sheets instead of side panels, stacked
    button groups, full-width CTAs.
11. **Show button state in the button itself.** Loading, saving and progress live inside the button that triggered the
    action, never in a separate spinner, banner or page overlay. See [Button state](#button-state).
12. **Name every icon-only action.** Any actionable element that shows only an icon or image, or visible text of 3 characters or fewer ("Aa", "UI"), gets a tooltip that describes the action ("Set small font size"). The same text is its accessible name. See [Tooltip](#tooltip).

## 2. Information architecture

```
/                       Introduction (first statement with its actions, about me, second statement, principles, Figma file, statements, tools, technologies)
/selected-works          Selected works 2021–2026 (German URL: `/ausgewaehlte-projekte`)
/agent-view             The introduction and selected works content as plain markdown (no styling)
/api/introduction      The introduction content as JSON (same copy, tools and technologies as the page)
/api/selected-works    The selected works as JSON (projects, featured one first; same data as the page)
/api/resume            The résumé as JSON (static route handler; not linked from the site)
/robots.txt            Allows all crawlers and names the sitemap
/sitemap.xml           Every page in both languages, with `hreflang` versions
```

- **Languages**: German (default, no URL prefix) and English. English pages live under `/en` (`/en`, `/en/selected-works`); German has no prefix and its own slugs (`/`, `/ausgewaehlte-projekte`; German `/selected-works` redirects there). Code always uses the internal path (`href="/selected-works"`); `routing.pathnames` (`src/i18n/routing.ts`) maps it to the URL. The first visit follows the browser language (`Accept-Language`). The language switcher in the footer (`LanguageSwitcher`, a `Select` named "Language: Deutsch": the list holds "Deutsch" and "English", each named in itself with its `lang` attribute; it opens upward and keeps the arrow keys, typeahead and `Esc` of every `Select`) opens the same page in the other language and remembers the choice in a cookie; the switch is a client navigation (`router.replace` with the new locale, no prefetch, so a stale prefetched redirect cannot undo it), and focus returns to the trigger after the page has changed (the layout mounts again, so the switcher restores it), which keeps the footer in view. Choosing the current language does nothing. An unknown URL shows a localized 404 (`app/[locale]/not-found.tsx`, reached through the `[...rest]` catch-all) inside header and footer, with one link to the introduction. Accepted limit: the server answers 404 with an empty shell, so this page needs JavaScript; keeping the real status wins over server-rendered content. Every page sets a canonical URL and `hreflang` versions (`pageAlternates`). The switcher is not a theme setting: it changes the page, not its look. `<html lang>` follows the locale. Route handlers (`/api/*`, `/agent-view`) have no prefix; they return German and take `?locale=en` for English (the footer link adds it on `/en`). UI text lives in `messages/{de,en}.json` (`useTranslations`), long copy (statements, principles, projects) in locale-keyed modules next to the data (`getIntroductionStatements(locale)`, `getProjects(locale)`). Tool and technology names stay as they are; group names are translated only where a German term exists. Project roles and categories stay English. Setup: `next-intl` (`src/i18n`, `src/proxy.ts`, `messages/`). Internal links use `Button` (locale-aware; `localized={false}` for `/agent-view`) or `Link` from `@/i18n/navigation`, never `next/link`, so the prefix stays.
- **Search and sharing**: page titles are "UX Engineer | <page>, Dominik Rubröder Portfolio". Every page shares the image `public/avatar-share-image-1200-630.jpg` (`pageOpenGraph`). Structured data (`src/lib/seo/structured-data`) names the job title "UX Engineer" and holds no email address: website and person on every page, a `ProfilePage` per language on the home page, the project list (`ItemList`, page order, project URLs) on selected works. `hreflang` comes only from the page `<head>`, not from a `Link` header. `/agent-view` and `/api/*` send `X-Robots-Tag: noindex`.

- Navigation is **content-led**: `HeroNavigation` ("More" list at the end of a page) links to the other top-level pages
  and hides the current page. There is no persistent main menu.
- The header carries identity (avatar, name, role), the theme switch
  button (an arrows left-right icon, labelled "Switch to <theme> theme", visible at every width) and three accent swatches
  (blue, violett, orange). Identity and all actions share one row at every width; below `sm` avatar, text and controls are smaller (below 320 px the name may wrap).
- **Agent view** (`/agent-view`) is a text document for AI agents and readers who want the content without design. It lists identity and profile links, then the introduction content (first statement, about me, second statement, principles, the other statements, all tools and technologies, main lists first, then the drawer content), then the selected works, then the certifications. It is not part of `HeroNavigation`; the only link lives in the footer, centered on its own line above the copyright line, at every width. It is a small `ghost-foreground` button (renders as an anchor). Same tab, no prefetch (`Button` accepts `prefetch={false}`, passed to the Next.js `Link`). The page has a "Back to the site" link and ignores all theme settings.
- Deep links to sections use `scroll-mt-responsive` so sticky bars never cover the target.
- `ScrollToTop` resets the scroll position on route change.

## 3. Page patterns

### Page anatomy

Header → (optional intro) → sections in a `Container` → `HeroNavigation` → still, horizontal `Divider` (part of `Footer`, on every page) → `Footer`.
Inner pages use `PageTemplate` (H1 + hero blockquote + content).

### Section reveal

Sections fade/slide in once when they enter the viewport (`Animate`, `once: true`). They never replay on scroll back.
Above-the-fold content uses delays (0.16 / 0.32 / 0.44 s) to stagger; below-the-fold uses viewport triggers.

### Sticky headings

`h2` sticks to the top of the viewport while its section scrolls (`sticky-headline`). While the header is sticky (below `lg`), the heading stops under it: 1 px above the lower edge of the header (`--header-height`), so no content shows through a seam while scrolling; from `lg` it stops at the top. The heading keeps its own compositor layer (`will-change-transform`) and is never inside a reveal (`Animate`): a reveal would fade and shift its background while it is stuck. Only the content below it glides in. Padding is `pt-2 pb-3` while the header is sticky and `pt-5 pb-3` from `lg`. The drawer plus beside a heading adds no height (`-my-1`) and pulls to the column edge (`-mr-3`).
This keeps context on long pages. Opt out with the `sticky-none` class where the heading sits inside a card or band.

### Hero actions

The hero section on the home page ends with a plain action row under the first statement (not sticky, not on other pages); the "About me" section follows it. The row holds one primary link, "Selected works", a quiet "Resume" button (`ghost-foreground`, opens the résumé PDF in a new tab) and five icon links: the Figma design system, GitHub and LinkedIn, then the two certificates (Atomic Design, Subatomic; PDFs) at the end of the row. Each opens in a new tab and is named by its tooltip ("Certified in Atomic Design", "Certified in Subatomic Design", "Open my GitHub profile", …). Below `sm` the two buttons stack, each full width, and the icon links sit centered below them; from `sm` the buttons share one row and the icon links sit at the right. All five icons show at every width (220 px, centered below `sm`). `/selected-works` has no such row; the avatar in the header links back to the introduction. The row reveals together with the hero statement, as part of the same section (`Animate`, 0.16 s delay).

### Intro

On first load a typewriter overlay shows a random short phrase (`IntroProvider`, `TypewriterOverlay`). The page itself is always rendered underneath: the server HTML holds the full content, and the overlay (and, before hydration, an opaque `IntroCover` in the same place) only covers it. Reveals are held back (`AnimateHold`) and play once the overlay is gone. The intro keeps its full length (typing plus a 1.2 s hold, about 4 s); it is not shortened.

- Once per page load: switching the language mounts the root layout again, but the intro does not replay. The switch also resets the attributes of `<html>`; the theme is restored before the browser paints (`ThemeProvider`, layout effect). The pre-paint theme script (`ThemeInitializerScript`) runs only from the server HTML.
- Skippable: any key press (a lone `Shift`, `Control`, `Alt` or `Meta` does not count) or a pointer press closes it early, so a keyboard user's first `Tab` or `Esc` dismisses it too. The overlay is `aria-hidden` (decoration); screen readers read the page behind it.
- No intro with the OS setting `prefers-reduced-motion: reduce`, with the in-app animations switch off, and without scripting. CSS hides the cover before first paint in all three cases (`[data-intro-cover]`), so nothing flashes.
- Agents and inspections skip it with `NEXT_PUBLIC_AGENT_MODE="true"` in the untracked `.env.local` (restart `next dev`; default `false` in `.env`). Agent mode forces animations off, like the in-app switch: no cover, no held reveals, scroll reveals show their final state at once. It is a build-time switch for tooling, not a visitor setting: no animation value is saved.
- It must never trap focus or delay content by more than a few seconds; without JavaScript the content is simply there.

### Principles section

The home page lists the seven core design principles as a numbered list below the second statement, split from it and from the Figma file by a `Divider`. Each entry reads "Design … — …" and comes from `feature/design-principles`, as do the copy in `/agent-view` (bold title, then the description), the `/api/introduction` `principles` array (`id`, `title`, `description`) and the tooltips of the marked terms "context-based", "sustainable" and "purposive". Change the words in that module only.

### About me section

The home page shows an "About me" section (`h2`, `getAboutMe` in `feature/introduction`) below the first statement and its actions, split from them and from the second statement by a `Divider`: a short personal story as plain paragraphs, without a quote, ending in a bullet list of current focus points, where "DESIGN.md" is an `ExternalLink` to the file on GitHub (the `production` branch, so it shows the latest released file) and "behavioral patterns" ("Verhaltensmuster") links `UX_PRINCIPLES.md` the same way. It is not an accordion and has no extra action. The same copy is in `/agent-view` (`### Über mich` / `### About me`, after the first statement) and in `/api/introduction` as `aboutMe`, in the same paragraph shape as statements (strings, `{ quote }` and `{ list, leads?, links? }`). A list item that starts with one of `leads` ("Creating skills:", "Agentic UX design:", "Interaction & workflow design:"; German "Skills erstellen:") shows that lead-in bold (`b`); `/agent-view` writes it as `**…**`.

### Design system embed

Below the principles, split by a `Divider`, the home page shows a "Designing my system" ("Mein System gestalten") section (`FigmaEmbed`, `feature/figma-embed`): Figma's embedded viewer with the portfolio's file. It loads by itself once the visitor scrolls near it (`loading="lazy"`), without a notice or button; Figma then receives the visitor's IP address and may set cookies. Over the viewer, scrolling and touch gestures move the Figma canvas; the page scrolls beside it. The frame is named for screen readers ("Portfolio design system in Figma") and the viewer can go full screen. A short note below the viewer says what the file shows (the working style: native Figma tokens, variables, modes and styles).

### Statement sequence

Big statements separated by three-dotted dividers create a read-and-scroll rhythm. Keep one idea per statement. A statement may carry optional `paragraphs` (`introductionStatements[n].paragraphs`): body text under the statement, same copy in the page, `/agent-view` and `/api/introduction`. An entry is a plain string, `{ list }` (a bulleted list; a Markdown list in `/agent-view`) or `{ quote, author? }`, which renders as a `Blockquote` (accent bar, optional "– author" line) between the paragraphs, left-aligned in the column; `/agent-view` prints it as a Markdown `>` quote and `/api/introduction` passes the object through. Keep them short; the statement stays the hero. On the home page a statement's role follows its position: the first is the `h1`, the last sits on the accent band; any number may sit between.

## 4. Component behavior

### Avatar

Round photo (a hand-cut blob in Wireframe, shape only, no behavior change). `as="Link"` (header) links to the introduction; `as="Image"` is a plain image.

### Brand / logo list

Grid of tools and technologies; each entry may link out. Logos inherit color tokens so they remain visible in dark and
wireframe themes.

A brand is identified by its name. Without its own `logo`, the name must be a key of `brand-logo-registry.ts`, so a
typo or rename fails the type check. `BrandLogo` gives each logo a generated id, which its SVG `url(#…)` references
need. In drawer rows (`BrandRow`) the visible name is the accessible name, plus a hidden "(opens in a new tab)"; the
logo is hidden from assistive tech, and there is no native `title` or `aria-label`. A name of 3 characters or fewer
gets the "Open <name> website" tooltip.

The lists of the home page drawers (`BrandDrawer`) load on demand: on hover, focus or press of the plus, or on
open, so the first page load carries neither their code nor their markup. Until then the body says "Loading list…"; a
failed load says to close and reopen. Project stack drawers get their short lists from the server as `children`.

The main tools and technologies on the home page (`BrandList`) flow in one wrapping row at every width, never in fixed
columns.

### Button

- Renders `<button>`, `<Link>` or `<a>` depending on props — pick the semantic element via props, not wrappers.
- Internal `href` → client navigation, same tab. The link kind comes from the scheme or file ending only
  (`getLinkKind`), never from a substring. `http(s):`/`.pdf` → new tab with `rel="noopener noreferrer"` and an
  arrow-up-right indicator (hide only with `hideExternalIndicator`).
- `mailto:` / `tel:` → accessible label ("Write email to …", "Call …").
- `download` → opens file in a new tab with a descriptive label.
- States: hover (color shift, radius tighter), active (`scale-95`), focus-visible ring, disabled (`not-allowed`
  cursor). Ghost buttons reveal a tinted pill on hover/press.
- Icon-only buttons set `iconOnly` and a `label`. The `label` is the accessible name and the `Tooltip` text; no native
  `title` is set (see [Accessibility](#7-accessibility-behavior)).
- Visible text is the accessible name. Do not override it with `aria-label`.
- Links that open a new tab add a visually hidden "(opens in a new tab)" (icon-only: appended to the `aria-label`).
- Min target: 44 px (`medium`, `large`).
- `prefetch={false}` on an internal `href` turns off Next.js prefetching. Use it for targets that are not pages (for
  example `/agent-view`, a plain text document).

#### Button state

Loading, saving and progress belong inside the button that triggered the action. Do not move feedback to a separate
spinner, banner or page overlay.

- Keep the button in place. Do not change its size, so the layout does not shift.
- Disable the button while the action runs, to prevent double submits.
- Swap the label to the active form of the action: "Save changes" becomes "Saving…". Add a spinner when the wait is
  noticeable.
- Show determinate progress in the button when the duration is known (for example "Uploading 40%").
- Resolve the state in the button: confirm success or show the failure, then return to the idle label.

### Button group

Wraps with `gap-2`. `stretchButtons`: stacked and full-width on mobile, inline from `sm`. `minimizeSpacing`: tight
segmented look for related toggles (e.g. accent swatches).

### Cursor

Accent-colored dot instead of the system arrow, on devices with a fine pointer (`hover: hover`, `pointer: fine`).

- Clickable elements: the dot grows. Press (`:active`): the dot shrinks. Together they confirm "this is clickable" and
  "this registered".
- Unavailable (`:disabled`, `aria-disabled`, `data-disabled`, `.cursor-not-allowed`): the dot becomes a faded
  rounded rectangle with a bar. Shape, not only opacity, says "not available".
- Text fields: vertical pill, so the insertion point stays precise. Zoom, grab and busy states have their own shapes.
- Not applied under forced colors (system cursor stays) or on touch.
- Opt out with `data-theme-cursor='system'` on `<html>`. There is no settings control for it yet.
- Never rely on cursor shape alone: states are also shown in the element (focus ring, disabled styling, labels).
- Use `cursor-*` Tailwind classes as before; `cursor.css` maps them to the images.

### Divider

Visual rhythm only: `Divider` as the section break (also separating projects on `/selected-works`). Hidden
from assistive tech or semantically plain; never carries meaning alone. `Divider` stacks vertically by default; `alignment="horizontal"` lays the dots in a row; `animate={false}` keeps them still.

### Project metadata

The hero project on `/selected-works` is AI Cockpit. A project without a public page has no `url`: no "View <project>" button and no preview link. Without a timeframe the "Timeframe" row is omitted.

A longer project description is split into short paragraphs. In the data, `description` is an array with one `{ text }` object per paragraph; the page, `/agent-view` and the API keep the paragraph breaks. A paragraph may carry `links` (`{ label, href }`): the first occurrence of each label becomes an `ExternalLink` (`primary-foreground` on the hero band). Links in responsibility bullets use it too. `notes` (small print under the call to action) has the same shape, one `{ text, links }` object per line; the API lists its links in `notesLinks`. `/agent-view` writes Markdown links; the API keeps plain text and lists them in `descriptionLinks`.

Short metadata is always visible, never folded away. Each project card on `/selected-works` shows "Timeframe" as the first row below the call to action and notes: a small label over its value ("2024 – Present", plain text), left-aligned; the value stands out (DESIGN.md §5). Projects name no company.

Every project with tools or technologies shows, below the timeframe row, one row per list: the headline "Tools & Resources" ("Tools & Ressourcen") or "Technologies" ("Technologien") with a plus on the right. The whole row is one button (inside the `h3`): a click or tap anywhere on the bar opens its drawer. The hover pill shows only on the headline or the plus, each hugging its content; the space between has the clickable cursor but no pill. Keyboard focus rings the whole row. Each row has its own drawer, titled like the row, with the project name below the title and one row per brand in a card (`BrandRowList`, as in the home page drawers), in data order; every row links to the product website in a new tab. The visible headline names the button; a hidden suffix adds the project ("Technologies of HD+"), so it needs no tooltip. A list without entries has no row. `/agent-view` prints the same two lines for every such project; the API always holds `tools` and `technologies`.

### Drawer

Used for secondary content (tools, technologies, education, UX).

- Opens from a trigger button placed next to the section heading (e.g. "Main tools" ⟶ drawer button).
- Mobile: floating bottom sheet, inset from left, right and bottom, rounded corners, swipe down to dismiss, optional swipe
  handle. Large screens (≥ 1280 px): floating side panel from the right, inset from the edges, swipe right to dismiss.
- Modal: backdrop dims content (transparent on `xl`), focus is trapped, `Esc` and backdrop click close it, scroll is
  contained inside.
- Content is capped to the readable width; header and footer stay visible.
- The title (`DrawerTitle`) is not a heading element. It names the dialog through `aria-labelledby`.
- Content goes in `DrawerBody`, never a hand-rolled `div`: it sets the padding and drops the top margin of its first
  child and grandchild, so every drawer has the same gap under the title.

The tools and technologies drawers ("More tools", "More technologies") list only what the home page does not already show; a group left empty is omitted. `/agent-view` and `/api/introduction` `groups` follow the same rule.

Both drawers render their groups with `BrandGroupList` (`feature/brand`, each group a `BrandRowList` card): groups and brands sorted A–Z, 8 px between a group
name and its card, 24 px between groups, as in the theme setting sections.

### Links

Plain `a` elements get the `interactive` behavior (pointer, transition, `active:scale-95`) and turn `foreground` on
hover. Use `interactive-none` when a wrapper already handles the interaction (e.g. a link row with a group hover).
Use `ExternalLink` for inline links to other sites. It is underlined, opens in a new tab, wraps with the sentence, and is named by its visible text plus a hidden "(opens in a new tab)": no `title`, no `aria-label` override. Project preview images are the exception: no `active:scale-95`.

### Nested lists

An unordered list inside a list item shows outlined circles. A nested ordered list continues the parent number (1.1, 1.2, 2.1). Markers are native, so screen readers still announce a list. Use `Ul` / `Ol` or bare `ul` / `ol` inside an `li`; no extra class.

### Term

Inline word with a round dotted `primary` underline (a pencil stroke in Wireframe) that explains itself in a `Tooltip` on hover, keyboard focus and click or tap (`tabIndex=0`, so Tab reaches it). A click keeps the hint open until `Esc`, a click elsewhere or blur; hover alone closes it on leave. Not a link: it never navigates. The hint is a short phrase, no interactive content. The hint is also kept in a `hidden` span that `aria-describedby` on the term points to, because the tooltip popup only exists while open: screen readers get the explanation on focus, and it stays out of the visible text and the copied text. In data, list terms on the statement (`terms`: word → hint); the first match in the paragraphs is marked, several terms per paragraph work. Agent view prints it as "term (hint)", so the explanation is not lost without styling.

### Theme switch

The header button (an arrows left-right icon, first control in the header) selects the next theme on every click, looping through the registry (Default, Wireframe). There is no drawer and no further setting: each theme applies its own defaults for accent, animations, radius and container width, at once.

- Its tooltip and accessible name name the action and the target: "Switch to Wireframe theme".
- A polite live region announces the result ("Theme: Wireframe") for screen readers.
- Appearance stays `system` and font size `medium`; a value saved earlier still applies, but nothing in the UI changes it.
- The three accent swatches change only the accent and keep the theme.

### Select

`Select` is a Base UI listbox (arrow keys, typeahead, `Esc` closes the list and returns focus to the trigger). The trigger does not shrink on press or while open (no `active:scale-95`): the list anchors to the trigger's box on pointer down, and a scaled box would leave it too narrow and offset, which animations off cannot correct afterwards. It can be controlled (`value`, an option `key`), and its name includes the setting ("Language: Deutsch"). Options may carry an icon and a "Default" tag (`isDefault`). `Select` takes `side` and `align` for where the list opens (default below, end-aligned; the language switcher opens above, centered) and an option `lang` for text in another language.

### Tooltip

**Global rule:** every actionable element (button, link, swatch, trigger) that is icon-only, image-only or shows 3 characters or fewer has a tooltip. Longer visible text already names the action and needs none. Use `Button` with `iconOnly` + `label`; for a non-`Button` element (swatch, avatar link, project preview link, custom button) wrap it in `Tooltip` with `render`. A preview link reads "Open <project> in a new tab"; its tooltip sits centered over the image (`centered`) and lets clicks pass through. The image does not shrink on press. Never rely on a native `title`: it is unreachable by keyboard and touch.

Short text on hover and keyboard focus that explains an icon-only action. The text names the action, not the object: a verb plus what it acts on, in sentence case ("Switch to Wireframe theme", "Set blue accent color", "Close dialog", "Open my GitHub profile"). "Open" for panels and external pages, "Go to" for internal navigation, "Set" for choices, "Close" for dismissing, "Enable"/"Disable" for switches. No "Click to", no bare nouns. It is also the accessible name, so it must make sense read alone. Opens after a short delay, closes on `Esc`
or blur, never holds interactive content. Fades and grows out of its trigger, and goes back the same way, faster; with
reduced motion or animations off it appears and disappears at once. Touch has no hover, so the `aria-label` carries
the same text.

### Typewriter

Types phrase character by character; shows full text immediately when reduced motion is on.

## 5. Interaction patterns

### Settings persistence

Theme, accent, animations, radius and container width (and an appearance or font size saved earlier) are saved to
`localStorage` (`dr-theme*`). An inline script applies them before first paint (as `data-theme-*` attributes on `<html>`)
to avoid a flash. Invalid or missing values fall back to the saved theme's defaults; an unknown theme falls back to
Default. If storage is unavailable (private window, blocked site data) a change still applies for the session and
defaults return on the next load. Settings are never sent to a server.

### Theme switching

- **Appearance**: light / dark / system. `system` is the default and follows OS changes live; no control sets it.
- **Accent**: neutral (black/white), blue, violett, orange. Applies instantly.
- **Theme (style)**: Default ("Intense accent UI") / Wireframe ("Sketch-based UI"); a click on the header button switches to the next one. Wireframe uses a handwritten font and grayscale images, icons and logos while the accent is neutral; picking a color accent shows them in color. Selecting a theme applies its defaults for accent, animations (off: content appears at once, no reveal, intro typing, bounce or pulse, no CSS transition), radius and
  container width (Wireframe: neutral accent, animations off, square corners; Default: blue, animations on, 6px). The
  accent swatches' tweaks are replaced; appearance and font size stay.

### Motion

#### Native CSS first

Animations run on the browser's native engine whenever possible. CSS transitions, `@keyframes` and Tailwind utilities
are declarative, run off the main thread, need no JavaScript bundle or hydration, and honor `prefers-reduced-motion`
through a single media query. JavaScript animation (`motion`) is the exception, not the default. It is reserved for what
CSS cannot do, such as scroll or viewport-triggered reveals with orchestration, gesture-driven or physics-based motion,
or animating values that CSS cannot interpolate.

- Always prefer CSS animation whenever possible. Switch to JavaScript animation only when the animation can not
  otherwise be achieved.

#### Behavior

- Every animation is `reduced-motion` aware: CSS uses `motion-safe:` or `prefers-reduced-motion`, JavaScript
  animation runs inside `MotionConfig reducedMotion="user"` or checks the preference itself.
- Reveals run once; hover/press feedback is immediate.
- With reduced motion enabled (OS) or animations disabled (in-app), content appears without movement and keeps its
  order and hierarchy.
- Nothing animates infinitely inside reading areas, except the three-dotted divider (small, sequential bounce; static
  when animations are off and with reduced motion).
- The in-app animation switch (`data-theme-animations`) and the OS reduced-motion setting both end motion; either one is
  enough. Wireframe starts with animations off.

### Navigation

- Internal links: same tab, scroll to top.
- External links: new tab, arrow indicator, descriptive label.
- Sticky elements must never hide a focused element or anchor target.

### Hover, focus, active

Every interactive element has: default → hover → focus-visible → active → disabled. Hover is never the only way to
reach information (touch, keyboard).

### Loading

Prefer server-rendered content and `Suspense` boundaries; images have fixed dimensions to prevent layout shift;
hero images use `preload`. No spinners for content that renders statically.

### Empty / error states

Optional data (preview image, description, notes) is simply omitted — layout adapts (`project.previewImage ?
image : logo`). Missing context never renders placeholder text.

### Copy

Short, concrete, first person. Sentence case. Labels name the outcome ("Selected works", "View Value Booster Commerce OS", "Done"),
not the mechanism ("Click here", "Submit"). Tooltips and icon-only labels are actions ("Switch to Wireframe theme"), see [Tooltip](#tooltip).

## 6. Responsive behavior

| Width         | Behavior                                                                              |
| ------------- | ------------------------------------------------------------------------------------- |
| `< xs` (375)  | Single column, tightest gaps, compact header in one row, statements `text-4xl`        |
| `xs` – `sm`   | Compact header in one row; statements `text-5xl`                                      |
| `sm` (640) +  | Full-size header; button groups inline; `text-7xl` statements                         |
| `lg` (1024) + | Header becomes non-sticky; decorative SVG shapes appear; section scroll offsets reset |
| `xl` (1280) + | Drawers become side panels; scrim becomes transparent                                 |

Rules: no horizontal scroll (`overflow-x-hidden` on body is a safety net, not a design tool); touch targets ≥ 44 px;
primary action sits in the first screen, below the opening statement.

## 7. Accessibility behavior

- Tab order follows visual order; no positive `tabindex`.
- Overlays: focus moves in, is trapped, returns to the trigger on close.
- Live preferences: `prefers-color-scheme`, `prefers-reduced-motion` are honored by default.
- Links that open new tabs state it; icon buttons are labeled; images have meaningful `alt` (decorative = empty).
- Icon-only button actions always have a tooltip that explains what the action does, unless a clear visible label
  already does. The tooltip shows on hover and keyboard focus, never on hover alone.
- Color is never the only signal (active states also change tint/underline/weight).
- Text can scale 90–110 % without loss of content or overlap.

## 8. Do and don't

**Do**

- Reuse an existing pattern before inventing one.
- Give every action immediate, visible feedback.
- Keep overlays dismissible three ways: control, scrim, keyboard.
- Test keyboard-only, a 375 px viewport, dark mode, wireframe and reduced motion.
- Persist only preferences; keep storage keys prefixed `dr-`.

**Don't**

- Hide essential content or actions behind hover.
- Auto-open drawers or dialogs.
- Hijack scroll or snap pages.
- Add sticky bars (the header is the only sticky chrome).
- Add a second primary CTA to a view.
- Open internal links in new tabs.
- Use animation to convey state that has no other cue.
- Block rendering on decorative elements (intro, shapes).

## 9. Checklist for new UI

1. Which existing pattern does this extend?
2. What is the one primary action?
3. What happens on hover, focus, active, disabled, touch? For async actions: where do loading, progress, success and
   failure show in the button?
4. How does it look/behave with reduced motion, dark mode, wireframe, 110 % text?
5. Is it operable and understandable with keyboard and screen reader?
6. What does it do when data is missing?
7. Is the behavior documented here?
8. Does it work in every theme (Default, Wireframe), appearance, accent, radius setting and font size, and does it match the documented style patterns in DESIGN.md?
9. Did I run the accessibility checks (contrast, focus, keyboard, accessible names, landmarks, reduced motion) while building, and fix or report every violation?
10. Only if a Figma sync was requested: is the matching component created or updated (variants, states, tokens as variables)?
11. Is every icon-only, image-only or 3-characters-or-fewer action named by a tooltip (verb + object)?
12. Do the seven core design principles hold ([DESIGN.md §1.1](./DESIGN.md#11-core-design-principles)): a clear goal, action or intent for each element; context of people, environment and brand; reuse of the system; the root problem; the business case; maintainability; the experience as a whole?

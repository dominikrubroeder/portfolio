# UX_PRINCIPLES.md

How the portfolio **behaves**: recurring principles, component behavior and interaction patterns. For how it **looks**,
see [DESIGN.md](./DESIGN.md).

> Describes current behavior in code. When behavior changes, update this file in the same change.

## 1. Principles

The seven core design principles (context, purpose, system, problem, business, sustainable, experience) come first; see [DESIGN.md §1.1](./DESIGN.md#11-core-design-principles). The principles below apply them to behavior.

1. **Content first, chrome second.** The reading column, statements and project work lead. Controls stay small and
   peripheral.
2. **One clear next step.** Each view has one dominant action. Home: "Selected works" (the hero actions below the first statement). Project cards:
   "View <project>".
3. **The visitor is in control.** The accent color is a user choice, remembered and never forced. Light or dark always follows the OS setting; reduced motion is respected.
4. **Instant feedback.** Every hover, press and toggle reacts visibly in ≤ 300 ms. State changes apply immediately —
   no "Save" step.
5. **Progressive disclosure.** Show the summary; put depth in drawers (home page tools and technologies), accordions (project stacks)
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
/                       Introduction (first statement with its actions, link groups, about me, second statement, principles, statements, tools, technologies)
/selected-works          Selected works 2021–2026: customer projects, then personal projects (custom skills, Figma file)
/agent-view             The introduction and selected works content as plain markdown (no styling)
/api/introduction      The introduction content as JSON (same copy, tools and technologies as the page)
/api/selected-works    The selected works as JSON (projects in page order, and custom skills; same data as the page)
/api/resume            The résumé as JSON (static route handler; not linked from the site)
/robots.txt            Allows all crawlers and names the sitemap
/sitemap.xml           Every page
```

- **Language**: English only (`<html lang="en">`), no locale prefix. UI text sits in the components, long copy (statements, principles, projects) in modules next to the data. Internal links use `Button` or `next/link`. Old URLs (`/en/*`, `/ausgewaehlte-projekte`, `/projects`) redirect permanently (`next.config.ts`). An unknown URL shows the 404 page (`app/not-found.tsx`) inside header and footer, with one link to the introduction. Every page sets a canonical URL (`pageAlternates`).
- **Search and sharing**: page titles are "UX Engineer | <page>, Dominik Rubröder Portfolio". Every page shares the image `public/avatar-share-image-1200-630.jpg` (`pageOpenGraph`). Structured data (`src/lib/seo/structured-data`) names the job title "UX Engineer" and holds no email address: website and person on every page, a `ProfilePage` on the home page, the project list (`ItemList`, page order, project URLs) on selected works. `/agent-view` and `/api/*` send `X-Robots-Tag: noindex`.

- Navigation is **content-led**: `HeroNavigation` ("More" list at the end of a page) links to the other top-level pages
  and hides the current page. There is no persistent main menu.
- The header carries identity (avatar, name, role), an email icon button (`mailto:`, tooltip "Contact me via …") and
  three accent swatches (blue, violett, orange). Identity and all actions share one row at every width; below `sm` avatar, text and controls are smaller (below 320 px the name may wrap).
- **Agent view** (`/agent-view`) is a text document for AI agents and readers who want the content without design. It lists identity and profile links, then the introduction content (first statement, about me, second statement, principles, the other statements, all tools and technologies, main lists first, then the drawer content), then the selected works (customer projects, then custom skills as personal projects), then the certifications. It is not part of `HeroNavigation`; the only link lives in the footer, centered on its own line above the copyright line, at every width. It is a small `ghost-foreground` button (renders as an anchor). Same tab, no prefetch (`Button` accepts `prefetch={false}`, passed to the Next.js `Link`). The page has a "Back to the site" link and ignores all theme settings.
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

The hero section on the home page ends with a plain action row under the first statement (not sticky, not on other pages); the link section follows it. The row holds one primary link, "Selected works", and a quiet "Resume" button (`ghost-foreground`, opens the résumé PDF in a new tab). Below `sm` the two buttons stack, each full width; from `sm` they share one row. `/selected-works` has no such row; the avatar in the header links back to the introduction. Below the row, one plain paragraph states the USP (design knowledge plus frontend engineering experience); it comes from `usp` on the first statement, also shown in `/agent-view` and `/api/introduction`. The row reveals together with the hero statement, as part of the same section (`Animate`, 0.16 s delay).

### Intro

On first load a typewriter overlay shows a random short phrase (`IntroProvider`, `TypewriterOverlay`). The page itself is always rendered underneath: the server HTML holds the full content, and the overlay (and, before hydration, an opaque `IntroCover` in the same place) only covers it. Reveals are held back (`AnimateHold`) and play once the overlay is gone. The intro keeps its full length (typing plus a 1.2 s hold, about 4 s); it is not shortened.

- Once per page load. The saved theme is restored before the browser paints. The pre-paint theme script (`ThemeInitializerScript`) runs only from the server HTML.
- Skippable: any key press (a lone `Shift`, `Control`, `Alt` or `Meta` does not count) or a pointer press closes it early, so a keyboard user's first `Tab` or `Esc` dismisses it too. The overlay is `aria-hidden` (decoration); screen readers read the page behind it.
- No intro with the OS setting `prefers-reduced-motion: reduce`, with the in-app animations switch off, and without scripting. CSS hides the cover before first paint in all three cases (`[data-intro-cover]`), so nothing flashes.
- Agents and inspections skip it with `NEXT_PUBLIC_AGENT_MODE="true"` in the untracked `.env.local` (restart `next dev`; default `false` in `.env`). Agent mode forces animations off, like the in-app switch: no cover, no held reveals, scroll reveals show their final state at once. It is a build-time switch for tooling, not a visitor setting: no animation value is saved.
- It must never trap focus or delay content by more than a few seconds; without JavaScript the content is simply there.

### Principles section

The home page lists the seven core design principles as a numbered list below the second statement, split from it and from the Figma file by a `Divider`. Each entry reads "Design … — …" and comes from `feature/design-principles`, as do the copy in `/agent-view` (bold title, then the description), the `/api/introduction` `principles` array (`id`, `title`, `description`) and the tooltips of the marked terms "context-based", "sustainable" and "purposive". Change the words in that module only.

### Link section

Between the hero and "About me", its own section between two dividers (`ProfileLinkGroups`, `feature/profile-links`): three `h3` groups, "Certifications" (both certificate PDFs), "Get insights" (Figma file, GitHub skills repository) and "Get in touch" (email, LinkedIn). Each link is a `ghost-foreground` button with its brand or certificate icon (email: the header envelope) and a visible label to its right; no tooltip, no external arrow. Links wrap to the next line. A screen-reader-only `h2` keeps the heading order. Page-only, not in `/agent-view` or the API.

### About me section

The home page shows an "About me" section (`h2`, `getAboutMe` in `feature/introduction`) below the first statement and its actions, split from them and from the second statement by a `Divider`: a short personal story as one bullet list, without a quote. It is not an accordion. The same copy is in `/agent-view` (`### About me`, after the first statement) and in `/api/introduction` as `aboutMe`, in the same paragraph shape as statements (strings, `{ quote }` and `{ list, leads?, links? }`). A list item that starts with one of `leads` shows that lead-in bold (`b`); `/agent-view` writes it as `**…**`.

### Selected works sections

`/selected-works` has two sections split by a `Divider`, each under a sticky `h2`: "Customer projects" (one list, every project with the same card) and "Personal projects" (custom skills, then the Figma file, each under an `h3`). Project titles are `h3`, their stack rows `h4`. Both sections keep an `id` (`customer-projects`, `personal-projects`) for direct links; the page has no table of contents.

Custom skills (`SkillsList`, `feature/skills`): name as `h4`, then muted text with the description, wrapping over as many lines as it needs, never cut. A published skill is one link to its GitHub folder (whole row, new tab, GitHub logo in its own column left of the name and description, arrow after the name). Hover, press and focus show the ghost pill across the whole row, with 12 px of padding pulled out by a negative margin so text stays on the column. The row does not shrink on press (`interactive-none`): the area is too large for that effect. An unpublished skill is plain text without logo or arrow. `/agent-view` (`#### Custom skills`) and `/api/selected-works` (`skills`) read the same data.

"Designing my system" (`FigmaEmbed`, `feature/figma-embed`): Figma's embedded viewer with the portfolio's file, wider than the reading column (up to 1920 px). It loads by itself once the visitor scrolls near it (`loading="lazy"`), without a notice or button; Figma then receives the visitor's IP address and may set cookies. The viewer starts inert, so scrolling and touch gestures over it move the page (`FigmaEmbedViewer`). A click or Enter on its cover (a transparent button named "Explore the Figma file", no visible hint) hands wheel and touch to the Figma canvas and moves focus into it. A mouse leaving the viewer, the "Scroll the page" button or focus leaving the frame gives them back. The frame is named for screen readers ("Portfolio design system in Figma") and the viewer can go full screen. A short note below the viewer says what the file shows.

### Statement sequence

Big statements separated by three-dotted dividers create a read-and-scroll rhythm. Keep one idea per statement. A statement may carry optional `paragraphs` (`introductionStatements[n].paragraphs`): body text under the statement, same copy in the page, `/agent-view` and `/api/introduction`. An entry is a plain string, `{ text, bold?, links? }` (a paragraph with bold phrases and inline `ExternalLink`s; Markdown links in `/agent-view`), `{ list }` (a bulleted list; a Markdown list in `/agent-view`) or `{ quote, author? }`, which renders as a `Blockquote` (accent bar, optional "– author" line) between the paragraphs, left-aligned in the column; `/agent-view` prints it as a Markdown `>` quote and `/api/introduction` passes the object through. Keep them short; the statement stays the hero. On the home page a statement's role follows its position: the first is the `h1`, the last sits on the accent band; any number may sit between.

## 4. Component behavior

### Avatar

Round photo. `as="Link"` (header) links to the introduction; `as="Image"` is a plain image.

### Brand / logo list

Grid of tools and technologies; each entry may link out. Logos inherit color tokens so they remain visible in dark mode.

A brand is identified by its name. Without its own `logo`, the name must be a key of `brand-logo-registry.ts`, so a
typo or rename fails the type check. `BrandLogo` gives each logo a generated id, which its SVG `url(#…)` references
need. In drawer rows (`BrandRow`) the visible name is the accessible name, plus a hidden "(opens in a new tab)"; the
logo is hidden from assistive tech, and there is no native `title` or `aria-label`. A name of 3 characters or fewer
gets the "Open <name> website" tooltip.

The lists of the home page drawers (`BrandDrawer`) load on demand: on hover, focus or press of the plus, or on
open, so the first page load carries neither their code nor their markup. Until then the body says "Loading list…"; a
failed load says to close and reopen. Project accordions get their short lists from the server as `children`.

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

No project on `/selected-works` is highlighted; the order in the data is the order on the page. A project without a public page has no `url`: no "View <project>" button and no preview link; its logo, if it has one, stands above the title and links to `logoLink` when set (AI Cockpit: the mediawave website, new tab, with a tooltip), else it is unlinked. Without a timeframe the "Timeframe" row is omitted.

A longer project description is split into short paragraphs. In the data, `description` is an array with one `{ text }` object per paragraph; the page, `/agent-view` and the API keep the paragraph breaks. A paragraph may carry `links` (`{ label, href }`): the first occurrence of each label becomes an `ExternalLink`. Links in responsibility bullets use it too. `notes` (small print under the call to action) has the same shape, one `{ text, links }` object per line; the API lists its links in `notesLinks`. `/agent-view` writes Markdown links; the API keeps plain text and lists them in `descriptionLinks`.

Short metadata is always visible, never folded away. Under the `h3` of a project with a `displayTitle`, a `dl` of label/value groups starts with "Project" (the project title, so the short name stays readable next to the longer headline), then the other groups; each group is the value in semibold over its small label. Each project card on `/selected-works` shows "Timeframe" as the first row below the call to action and notes: a small label over its value ("2024 – December 2026", plain text), left-aligned; the value stands out (DESIGN.md §5). Projects name no company.

Every project with tools, resources or technologies shows, below the timeframe row, one row per list: the headline "Tools" (software), "Research & Guidelines" (`resources` in the data, for example NN/G) or "Technologies", in this order, with a chevron before it. The whole row is one button (inside the `h4`): a click or tap anywhere on the bar opens its list below it, and closes it again (`Accordion`). The hover pill covers the whole row, including the empty space after the headline. Keyboard focus rings the whole row. All rows start closed, and opening one never closes another. The open list has no border and holds one entry per brand (`BrandRowList`), in data order, in two columns from `sm`; every entry links to the product website in a new tab. The visible headline names the button; a hidden suffix adds the project ("Technologies of HD+ Experience Platform"), so it needs no tooltip. A list without entries has no row. `/agent-view` prints the same lines for every such project; the API always holds `tools`, `resources` and `technologies`.

### Accordion

Detail that belongs to the content around it opens in place (project stacks). Use a `Drawer` for longer, secondary lists that stand apart from the page.

- The whole row is one button inside a heading; `Enter`, `Space`, click and tap toggle it. `aria-expanded` and the chevron (right closed, down open) show the state; the row itself never moves. The open panel is a region named by its row.
- Closed content is not in the tab order. Nothing opens by itself, and focus stays on the row.
- With reduced motion or animations off the list appears and disappears at once.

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

An unordered list item is marked by a small `primary` bar; a nested unordered list shows a dot, and a list nested in that one the bar again. An ordered list item shows its number over the same bar; a nested ordered list continues the parent number (1.1, 1.2, 2.1). The list keeps its semantics, so screen readers still announce it. Use `Ul` / `Ol` or bare `ul` / `ol` inside an `li`; no extra class.

### Term

Inline word with a round dotted `primary` underline that explains itself in a `Tooltip` on hover, keyboard focus and click or tap (`tabIndex=0`, so Tab reaches it). A click keeps the hint open until `Esc`, a click elsewhere or blur; hover alone closes it on leave. Not a link: it never navigates. The hint is a short phrase, no interactive content. The hint is also kept in a `hidden` span that `aria-describedby` on the term points to, because the tooltip popup only exists while open: screen readers get the explanation on focus, and it stays out of the visible text and the copied text. In data, list terms on the statement (`terms`: word → hint); the first match in the paragraphs is marked, several terms per paragraph work. Agent view prints it as "term (hint)", so the explanation is not lost without styling.

### Select

`Select` is a Base UI listbox (arrow keys, typeahead, `Esc` closes the list and returns focus to the trigger). The trigger does not shrink on press or while open (no `active:scale-95`): the list anchors to the trigger's box on pointer down, and a scaled box would leave it too narrow and offset, which animations off cannot correct afterwards. It can be controlled (`value`, an option `key`), and its name includes the setting. Options may carry an icon and a "Default" tag (`isDefault`). `Select` takes `side` and `align` for where the list opens (default below, end-aligned) and an option `lang` for text in another language.

### Tooltip

**Global rule:** every actionable element (button, link, swatch, trigger) that is icon-only, image-only or shows 3 characters or fewer has a tooltip. Longer visible text already names the action and needs none. Use `Button` with `iconOnly` + `label`; for a non-`Button` element (swatch, avatar link, project preview link, custom button) wrap it in `Tooltip` with `render`. A preview link reads "Open <project> in a new tab"; its tooltip sits centered over the image (`centered`) and lets clicks pass through. Only the visible browser window or logo reacts to hover and click, not the transparent image margin or the empty space beside a logo. The image does not shrink on press. Never rely on a native `title`: it is unreachable by keyboard and touch.

Short text on hover and keyboard focus that explains an icon-only action. The text names the action, not the object: a verb plus what it acts on, in sentence case ("Set blue accent color", "Close dialog", "Open my GitHub skills repository"). "Open" for panels and external pages, "Go to" for internal navigation, "Set" for choices, "Close" for dismissing, "Enable"/"Disable" for switches. No "Click to", no bare nouns. It is also the accessible name, so it must make sense read alone. Opens after a short delay, closes on `Esc`
or blur, never holds interactive content. Fades and grows out of its trigger, and goes back the same way, faster; with
reduced motion or animations off it appears and disappears at once. Touch has no hover, so the `aria-label` carries
the same text.

### Typewriter

Types phrase character by character; shows full text immediately when reduced motion is on.

## 5. Interaction patterns

### Settings persistence

The accent is saved to `localStorage` (`dr-theme*`); a font size, animation, radius or container width value saved earlier still applies. An inline script applies them before first paint (as `data-theme-*` attributes on `<html>`)
to avoid a flash. Invalid or missing values fall back to the saved theme's defaults; an unknown theme falls back to Default and its saved presets are removed. If storage is unavailable (private window, blocked site data) a change still applies for the session and
defaults return on the next load. Settings are never sent to a server.

### Theme switching

- **Appearance**: light or dark, always taken from the OS setting. It follows OS changes live, without a reload. No control sets it and nothing is saved.
- **Accent**: blue, violett, orange. Applies instantly.
- **Theme (style)**: only Default ("Intense accent UI") exists and no control changes it.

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
  enough.

### Navigation

- Internal links: same tab, scroll to top.
- External links: new tab, arrow indicator, descriptive label.
- Sticky elements must never hide a focused element or anchor target.

### Hover, focus, active

Every interactive element has: default → hover → focus-visible → active → disabled. Hover is never the only way to
reach information (touch, keyboard).

### Loading

Prefer server-rendered content and `Suspense` boundaries; images have fixed dimensions to prevent layout shift;
preview images load lazily. No spinners for content that renders statically.

### Empty / error states

Optional data (preview image, description, notes) is simply omitted — layout adapts (`project.previewImage ?
image : logo`). Missing context never renders placeholder text.

### Copy

Short, concrete, first person. Sentence case. Labels name the outcome ("Selected works", "View Value Booster Commerce OS", "Done"),
not the mechanism ("Click here", "Submit"). Tooltips and icon-only labels are actions ("Set blue accent color"), see [Tooltip](#tooltip).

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
- Test keyboard-only, a 375 px viewport, dark mode and reduced motion.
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
4. How does it look/behave with reduced motion, dark mode, 110 % text?
5. Is it operable and understandable with keyboard and screen reader?
6. What does it do when data is missing?
7. Is the behavior documented here?
8. Does it work in every theme (see DESIGN.md §9), appearance, accent, radius setting and font size, and does it match the documented style patterns in DESIGN.md?
9. Did I run the accessibility checks (contrast, focus, keyboard, accessible names, landmarks, reduced motion) while building, and fix or report every violation?
10. Only if a Figma sync was requested: is the matching component created or updated (variants, states, tokens as variables)?
11. Is every icon-only, image-only or 3-characters-or-fewer action named by a tooltip (verb + object)?
12. Do the seven core design principles hold ([DESIGN.md §1.1](./DESIGN.md#11-core-design-principles)): context of people, environment and brand; a clear goal, action or intent for each element; reuse of the system; the root problem; the business case; maintainability; the experience as a whole?

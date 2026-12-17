# DESIGN.md

Design language of the portfolio of Dominik Rubröder, UX Engineer. This file is the source of truth for **how the app
looks**. For **how it behaves**, see [UX_PRINCIPLES.md](./UX_PRINCIPLES.md).

> Token values live in `src/app/globals.css`. If this document and the CSS disagree, the CSS wins — then fix this
> document.

## 1. Vision

> "I connect the worlds of design and code."

The portfolio is itself the proof of the claim: a UI built like a product, with a design system, themes, tokens and
documented decisions. It should feel:

- Confident — big type, few elements, clear hierarchy
- Intentional — every element has a reason; nothing decorative for its own sake
- Fast — responsive, no layout shift, motion that never blocks reading
- Personal — handwritten accents (`Patrick Hand`), playful intro phrases
- Systematic — composed from `ui` building blocks and `feature` modules

Root style values, in short: **modern, vibrant, themeable**. Modern: large type, few elements, rounded controls, depth
from tone and borders instead of shadows. Vibrant: one strong accent color against a calm base. Themeable: every theme,
appearance, accent, radius and font size is a token change, never a component fork. They are the root values the `ui`
and `feature` READMEs repeat.

Hierarchy of what a visitor must grasp, in order: **identity → expertise → selected works → technical depth → contact**.

### 1.1 Core design principles

Seven principles sit above every rule in this file. Apply all seven to each UI you design or generate, as a human or as an
agent. They come from one data module (`feature/design-principles`) that the home page, `/agent-view`,
`/api/introduction` and the inline term hints read, so the words never differ. The visual principles in §2 and the
behavior principles in [UX_PRINCIPLES.md](./UX_PRINCIPLES.md) follow from them.

| #   | Principle                  | What it asks                                                                                   | In this portfolio                                                                                                                         |
| --- | -------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Design in context**      | Of the people, of the environment, of the brand                                                | People: keyboard, screen reader, agents. Environment: OS color scheme, reduced motion, font size, viewport, touch. Brand: tokens, themes. |
| 2   | **Design purposive**       | Serve a clear goal, action or specific intent                                                  | Every element has a reason: the goal of a view is named before its UI, and what serves no goal, action or intent is left out.             |
| 3   | **Design in system**       | Streamline principles, workflows, components as close as possible for one cohesive ecosystem   | `ui` + `feature` split, tokens first, one source per copy, code, docs and Figma kept in step. Same pattern, same behavior.                |
| 4   | **Design problem-focused** | Know the problem you are solving: the root problem, not its symptoms                           | State the problem before the UI. Fix a cause once (a token, a component) instead of overriding each symptom.                              |
| 5   | **Design business-aware**  | Cover the business cases of the company and its users, so design rests on an economic ground   | The page serves a goal: show the value of a UX engineer and give access to my resume.                                                     |
| 6   | **Design sustainable**     | Make maintainable systems that are documented, upgradeable, durable and efficient              | DESIGN.md and the decision log, registries, semantic HTML, native CSS first, lazy chunks, no dead code.                                   |
| 7   | **Design the experience**  | Make it enjoyable, with a satisfying, pleasurable ease of use; think of the product as a whole | One next step per view, instant feedback, short playful moments that never block, one journey from first load to contact.                 |

Check before you call a UI done: for whom and where (1), which goal, action or intent does each element serve (2), does
it reuse the system (3), which problem does it solve (4), does it serve the business goal (5), will it stay maintainable
(6), and does the whole journey feel good (7)?

## 2. Principles

Visual principles. They apply the core design principles in §1.1 to the look of the UI.

1. **Bold minimalism.** Large type, generous whitespace, one strong accent color. No gradients, no glass effects, no
   shadows for decoration.
2. **Token-first.** Colors, radii, fonts, widths and motion come from tokens. Components reference semantic tokens
   (`bg-primary`, `text-muted-foreground`), never raw values.
3. **Theme-ready.** Every component works in every theme, appearance (light/dark/system) and accent color. Themes change
   token values and a few structural flags — never component logic.
4. **Composition over configuration.** Build pages from small reusable parts (`ui` + `feature` split, tokens first).
5. **Content is the interface.** Statements, project work and reasoning are the hero. Chrome stays quiet.
6. **Accessible by default.** Contrast, focus, keyboard, reduced motion and semantic HTML are requirements, not polish.

## 3. Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 (CSS-first config in `globals.css`) · shadcn/ui
patterns on top of Base UI (`@base-ui/react`) and Radix · `motion` for animation · `class-variance-authority` +
`cn()` for variants · Lucide and Heroicons for icons · Vercel Analytics + Speed Insights.

> Next.js in this repo has breaking changes against common knowledge. Read `node_modules/next/dist/docs/` before
> writing framework code (see `AGENTS.md`).

## 4. Color

Colors are OKLCH tokens defined as CSS variables in `:root`, remapped into Tailwind through `@theme inline`.

### 4.1 Semantic tokens

| Token                                | Role                                                                                     |
| ------------------------------------ | ---------------------------------------------------------------------------------------- |
| `background` / `foreground`          | Page surface and primary text                                                            |
| `primary` / `primary-foreground`     | Accent: CTAs, links on hover, active states, dividers                                    |
| `primary-hover`, `primary-border`    | Interaction states of the accent                                                         |
| `primary-text`, `primary-text-hover` | The accent as text on `background` (text buttons, links, badges); AA in every appearance |
| `muted` / `muted-foreground`         | Secondary surfaces and body/supporting text                                              |
| `muted-hover`, `hover`               | Hover surfaces                                                                           |
| `border`                             | All borders and `hr` (set globally on `*`)                                               |
| `popover` / `popover-foreground`     | Drawers, dialogs, floating surfaces                                                      |
| `signal-yellow`                      | Rare highlight (event/attention moments)                                                 |

Neutral token values (`globals.css`). Dark overrides only the tokens that change; `hover` keeps its light value in dark
mode. Wireframe has its own set for both appearances.

| Token                              | Light                      | Dark                       | Wireframe light   | Wireframe dark    |
| ---------------------------------- | -------------------------- | -------------------------- | ----------------- | ----------------- |
| `--black`                          | `oklch(0 0 0)`             | same                       | same              | same              |
| `--white`                          | `oklch(1 0 0)`             | same                       | same              | same              |
| `--background`                     | `oklch(1 0 0)`             | `oklch(0.193 0 0)`         | `oklch(1 0 0)`    | `oklch(0 0 0)`    |
| `--foreground`                     | `oklch(0.301 0 0)`         | `var(--white)`             | `oklch(0 0 0)`    | `oklch(1 0 0)`    |
| `--muted`                          | `oklch(0.963 0.007 286.3)` | `oklch(0.28 0 0)`          | `oklch(0.96 0 0)` | `oklch(0.18 0 0)` |
| `--muted-foreground`               | `oklch(0.539 0.008 286.1)` | `oklch(0.711 0.006 286.2)` | `oklch(0.4 0 0)`  | `oklch(0.75 0 0)` |
| `--muted-hover`                    | `oklch(0.936 0.011 286.2)` | `oklch(0.341 0 0)`         | `oklch(0.92 0 0)` | `oklch(0.24 0 0)` |
| `--hover`                          | `oklch(0.963 0.007 286.3)` | unchanged                  | `oklch(0.96 0 0)` | `oklch(0.18 0 0)` |
| `--border`                         | `oklch(0.939 0 0)`         | `oklch(0.259 0 0)`         | `oklch(0.88 0 0)` | `oklch(0.28 0 0)` |
| `--popover`                        | `var(--background)`        | same                       | same              | same              |
| `--popover-foreground`             | `var(--foreground)`        | same                       | same              | same              |
| `--color-signal-yellow`            | `var(--color-yellow-300)`  | same                       | same              | same              |
| `--color-signal-yellow-foreground` | `var(--foreground)`        | same                       | same              | same              |

Body text is `text-foreground` (set once on `<body>`); `text-muted-foreground` marks secondary text: `small`, captions,
roles, descriptions and the `muted` variants of controls. The hierarchy is deliberate — do not flatten it by
coloring everything muted.

### 4.2 Accent colors

The user can pick the accent color at runtime (`data-theme-color`): **blue** (Default theme start), **violett**,
**orange** and the neutral **foreground** (Wireframe start: black on light, white on dark). A saved legacy `primary`
reads as `violett`. Each color accent defines `-foreground`, `-hover`, `-border` and `-text` siblings; the neutral
accent is
derived from `foreground` and `background`. Adding an accent means adding the full set and mapping it in the three
places in `globals.css` (`:root`, `@media (prefers-color-scheme: dark)`, `@theme inline`). Orange
(`oklch(0.58 0.237 31.3)`) with white text
measures 4.8 : 1; every accent passes AA with its foreground text.

`-text` is the accent used as text on `background`. In light it equals the accent. In dark it is the same hue, lighter,
because the accents themselves measure only 3.3–3.8 : 1 on the dark surface: `blue` `oklch(0.7 0.196 262.9)`,
`violett` `oklch(0.7 0.202 285.9)`, `orange` `oklch(0.7 0.19 31.3)` (6.2 : 1 or more on `background`, 4.9 : 1 or more
on `muted`). The neutral accent uses `foreground`. `primary-text-hover` is `primary-hover` in light and 20 % `white`
mixed in for dark, so a hover brightens on dark and darkens on light. Use `text-primary-text`, never `text-primary`,
for accent text on `background` (exceptions by owner decision: ordered list numbers and the quote author link); `text-primary` stays for text on `primary-foreground` fills such as `contained-white`.

| Accent                               | `--{name}`                 | `-foreground`       | `-hover`                                                        | `-border`                |
| ------------------------------------ | -------------------------- | ------------------- | --------------------------------------------------------------- | ------------------------ |
| `primary` (`:root` fallback, legacy) | `oklch(0.582 0.231 288.6)` | `oklch(1 0 0)`      | `oklch(0.526 0.261 284.4)`                                      | `oklch(0.472 0.285 277)` |
| `blue`                               | `oklch(0.546 0.245 262.9)` | `oklch(1 0 0)`      | `oklch(0.546 0.245 262.9)`                                      | `oklch(0.496 0.245 263)` |
| `violett`                            | `oklch(0.543 0.252 285.9)` | `oklch(1 0 0)`      | `oklch(0.51 0.269 282.7)`                                       | `oklch(0.483 0.281 279)` |
| `orange`                             | `oklch(0.58 0.237 31.3)`   | `oklch(1 0 0)`      | `oklch(0.555 0.234 31)`                                         | `oklch(0.52 0.219 31.1)` |
| `foreground` (neutral)               | `var(--foreground)`        | `var(--background)` | `color-mix(in oklch, var(--foreground) 82%, var(--background))` | `var(--foreground)`      |

`data-theme-color` remaps `--primary`, `--primary-foreground`, `--primary-hover` and `--primary-text` to the picked
accent (`--primary-border`
only for the neutral one). Tailwind aliases (`@theme inline`): `--color-primary`, `--color-blue`, `--color-violett`,
`--color-orange`, each with `-foreground` and `-hover`, plus `--color-primary-text` and `--color-primary-text-hover`.

### 4.3 Appearance

`light`, `dark` and `system` (the default, so first-time visitors get their OS preference). Dark mode is applied by the
`.theme-appearance-dark` class / `data-theme-appearance`
attribute on `<html>` (custom Tailwind `dark:` variant), not by the media query alone. Dark mode only overrides neutral
tokens (`background`, `foreground`, `muted*`, `border`); accents are shared. Wireframe has its own neutral set for
both appearances (pure white / pure black, gray tone steps).

### 4.4 60 / 30 / 10

- **60 %** `background` — calm foundation.
- **30 %** `muted`, `border` — structure, grouping, hover surfaces.
- **10 %** `primary` — energy. One full-bleed `bg-primary` band per page is the ceiling (see the last
  home statement, and the hero project on `/selected-works`).

## 5. Typography

| Role     | Font         | Token / utility |
| -------- | ------------ | --------------- |
| Headline | Outfit       | `font-heading`  |
| Body     | Outfit       | `font-body`     |
| Sketch   | Patrick Hand | `font-sketch`   |

| Token                 | Value                                                  |
| --------------------- | ------------------------------------------------------ |
| `--font-outfit`       | `'Outfit'`                                             |
| `--font-patrick-hand` | `'Patrick Hand'`                                       |
| `--font-headline`     | `'Outfit'`                                             |
| `--font-body`         | `'Outfit'`                                             |
| `--font-sketch`       | `var(--font-patrick-hand), 'Patrick Hand', cursive`    |
| `--font-role-heading` | `var(--font-outfit)` (Wireframe: `var(--font-sketch)`) |
| `--font-role-body`    | `var(--font-outfit)` (Wireframe: `var(--font-sketch)`) |
| `--text-base`         | `1.125rem`                                             |
| `--leading-statement` | `1.1` (`@theme`, set by `text-statement`)              |
| `--leading-h1`        | `1.05` (`@theme`, every `h1`, also the home `h1`)      |

- Outfit is loaded through `next/font/google` (`display: swap`, CSS variable `--font-outfit`).
- `font-heading` and `font-body` read the runtime role tokens `--font-role-heading` and `--font-role-body`. Default maps
  both to Outfit; Wireframe maps both to Patrick Hand (`--font-sketch`, weight 400 only, so bold is synthesized).
  Patrick Hand is already loaded for the sketch accents, so the switch adds no font request.
- Base text size is `1.125rem` (`--text-base`). The user can scale the whole UI via root font size: small 90 %,
  medium 100 %, large 110 %. **Always size with `rem`/Tailwind classes** so this scaling works.
- Element defaults live in `globals.css` (`@layer base`). Use bare `h1`–`h6`, `p`, `ul`, `ol`, `small`, `b` when
  possible; use the typography components (`H2`, `Ul`, `Ol`) when you need props.

| Level           | Size (mobile → desktop)                                                                                                                            | Weight   |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| Statement       | `text-statement`: fluid `clamp(2rem, (100vw − 2.5rem) / 7.6, 4.5rem)`, fixed `4.5rem` from `sm`; line height `--leading-statement`, `text-balance` | semibold |
| `h1`            | fluid `clamp(2rem, (100vw − 2.5rem) / 8.4, 3.375rem)`; line height `--leading-h1` (1.05), set globally for every `h1`                              | semibold |
| `h2`            | `min(1.875rem, (100vw − 4.5rem) / 11.2)` below `sm` (line height `2.25rem`), `2.25rem` from `sm`                                                   | semibold |
| `h3` / `.title` | `text-2xl`                                                                                                                                         | semibold |
| Body            | `text-base` (1.125 rem)                                                                                                                            | normal   |
| `small`         | `text-sm`, muted                                                                                                                                   | normal   |

Rules: sentence case everywhere; `text-balance` on large statements; headings are `font-heading`; no more than two
weights on a screen (normal, semibold/bold).

The project call to action sits `mt-4` (16 px) under the copy, and the rows `mt-6` (24 px) under it. **Project facts** (below the call to action): first the timeframe as a label over its value, label `text-sm` normal, value `text-base` semibold, so size and weight carry the emphasis, not a fainter color; status ("Present") is plain text, never a pill. Below it, with `pb-2` (8 px) of air, the stack rows. Each row is one full-width `text-xl` button in an `h4` (headline left, plus right). The whole bar is clickable, but the bar itself has no hover: headline and plus hug their content and each shows the ghost pill (`ghostPill`, `ui/button`) only under the pointer. Their padding pulls the row out (`-mx-3`), so text and icon line up with the text column. A project stack (tools, technologies) is not listed on the card: each list is an `h4` row that is one button (`primary-foreground` text and pill on the `bg-primary` band) that opens its own `Drawer` with a `BrandRowList`, the vertical rows of the home drawers. A brand without a logo file in the repo gets a text wordmark in `currentColor` (W3C, GOV.UK, Laws of UX). Brand names stay short ("NN/g"), so labels do not collide.

## 6. Layout and spacing

### 6.1 Containers

Use `<Container>` (`ui/container`). Never hand-roll `max-w-*` on page sections.

| `size`               | Width              | Use                                        |
| -------------------- | ------------------ | ------------------------------------------ |
| `container-readable` | `40rem` (default)  | Text, lists, most sections (+ `px-4`)      |
| `container`          | `90rem` (+ `px-4`) | Wide grids and galleries                   |
| `full-width`         | 100 %              | Full-bleed bands (e.g. primary hero)       |
| (panorama token)     | `82rem`            | Large preview imagery on `/selected-works` |

| Token                          | Value    | Note                                                 |
| ------------------------------ | -------- | ---------------------------------------------------- |
| `--spacing-container`          | `90rem`  | `@theme`: `container` size                           |
| `--spacing-container-readable` | `40rem`  | `@theme`: reading column; `wide` 64rem, `full` 90rem |
| `--spacing-container-panorama` | `82rem`  | `@theme`: panorama imagery                           |
| `--spacing-container-embed`    | `120rem` | `@theme`: Figma viewer, 1920 px at medium font size  |
| `--container`                  | `108rem` | `:root` runtime token                                |
| `--container-readable`         | `44rem`  | `:root` runtime token                                |
| `--container-panorama`         | `120rem` | `:root` runtime token                                |
| `--breakpoint-xs`              | `375px`  | added to the Tailwind breakpoints                    |

The reading column is intentionally narrow (40rem by default). A saved setting can widen it (no control sets it since 2026-10-22)
(`data-theme-container-width`: default 40rem, wide 64rem, full 90rem; it overrides `--spacing-container-readable`). It
is the signature of the layout: one column, centered,
scannable.

### 6.2 Rhythm

- `main` stacks sections with `space-y-8` (mobile) and `space-y-12` (`sm`+). Its top padding is `pt-3` (12 px) on mobile
  and `pt-8` (32 px) from `sm`; its bottom padding is `pb-8` (32 px) on mobile and `pb-12` (48 px) from `sm`, the same
  step as the gap between sections, so the last section never sits tight against the footer.
- The home page pulls its opening dot into the `main` top padding (`-mt-2`, `sm:-mt-4`, `lg:-mt-8`), so the first
  statement starts close to the header. Its bottom margin (`mb-3`, `sm:mb-4.5`, `lg:mb-4`) centers the dot optically:
  the visible gap to the avatar above equals the gap to the capitals of the statement below.
- The home hero actions are part of the first statement's section: `mt-6` (24 px) under the description at every
  width.
- A still, horizontal `Divider` sits between `main` and the footer on every page (`mb-6`, `sm:mb-10` below it).
- Sections are separated by `<Divider />` (three `primary` dots).
  The gap above and below a divider looks equal. On the home page, a section that opens with a sticky `h2` takes back
  the heading padding (`-mt-2`, `lg:-mt-5`), and a statement that follows a divider takes back part of its line box
  (`-mt-1`, `sm:-mt-2`). Main technologies follows main tools without a divider and adds `pt-8` (`lg:pt-11`).
- The section headings of `/selected-works` have `mb-6` (24 px), `sm:mb-10` (40 px) below them. It is margin, so the
  stuck heading does not grow.
- Headings: `h3`/`h4` get `mt-8 mb-3`; paragraphs `mb-3`; lists `my-4 space-y-2`.
- The `bg-primary` statement band pads its content `py-10` (40 px), and `py-12` (48 px) from `sm`.
- Spacing follows the Tailwind 4 px scale (1 unit = 0.25rem). Prefer even steps (2, 3, 4, 6, 8, 12).
- Breakpoints: Tailwind defaults plus `xs: 375px`.
- Page order puts the highest-impact content first and goes deeper toward the bottom.

### 6.3 Z-index

`z-20` content containers · `z-50` header · `z-100` (`z-index-100`) typewriter overlay · `z-max` (1000)
drawer panels and popups. Do not invent other layers.

| Token           | Value  |
| --------------- | ------ |
| `--z-index-100` | `100`  |
| `--z-index-max` | `1000` |

Header height below `lg` is the runtime token `--header-height`: `4.25rem`, `4.75rem` from `sm`. The header is fixed to it
and sticky `h2`s stick 1 px above its lower edge (`calc(var(--header-height) - 1px)`), so no seam shows content while
scrolling. The `h2` sets `will-change-transform` and never sits inside an `Animate` reveal, which would fade and shift its
background.

## 7. Shape

- Base radius token: `--radius` (6px at the default `md` setting); derived `sm`, `md` (clamped at 0), `lg`, `xl` (×1.4),
  `2xl` (×1.8), `3xl` (×2.2), `4xl` (×2.6), `5xl` (×4.4).
- The visitor sets the radius (`data-theme-radius`: none 0, sm 4px, md 6px, lg 10px). One variable drives every
  `rounded-*`
  utility, so the whole UI follows live. Default starts at `md`, Wireframe at `none`. In Wireframe the setting scales
  the uneven sketch corners (`--sketch-scale`: none 1, small 1.4, medium 1.8, large 2.4) instead of a plain radius, so
  the hand-drawn shape stays at every step.
  | Token | Formula | At `md` (6px) | `none` | `sm` (4px) | `lg` (10px) |
  |----------------|---------------------------------|---------------|--------|------------|-------------|
  | `--radius` | setting value | 6px | 0px | 4px | 10px |
  | `--radius-sm` | `max(0px, var(--radius) - 4px)` | 2px | 0px | 0px | 6px |
  | `--radius-md` | `max(0px, var(--radius) - 2px)` | 4px | 0px | 2px | 8px |
  | `--radius-lg` | `var(--radius)` | 6px | 0px | 4px | 10px |
  | `--radius-xl` | `var(--radius) * 1.4` | 8.4px | 0px | 5.6px | 14px |
  | `--radius-2xl` | `var(--radius) * 1.8` | 10.8px | 0px | 7.2px | 18px |
  | `--radius-3xl` | `var(--radius) * 2.2` | 13.2px | 0px | 8.8px | 22px |
  | `--radius-4xl` | `var(--radius) * 2.6` | 15.6px | 0px | 10.4px | 26px |
  | `--radius-5xl` | `var(--radius) * 4.4` | 26.4px | 0px | 17.6px | 44px |

- Interactive controls (buttons) use `rounded-2xl` and tighten to `rounded-xl` on hover.
- Panels (drawers) use `rounded-5xl` (the largest radius token, 4.4 × `--radius`).
- `rounded-theme-*` utilities are plain aliases of `rounded-*` and follow the radius setting in every theme.
- Borders are 1 px, `border` token, solid. Depth comes from borders and surface tone, not shadows.

## 8. Motion

Library: `motion`. Wrapper: `<Animate>` (`ui/animate`).

Motion principles and behavior rules (including "Native CSS first") live in
[UX_PRINCIPLES.md](./UX_PRINCIPLES.md#motion). This section lists the visual specs only.

| Token                   | Value                                              | Use                                |
| ----------------------- | -------------------------------------------------- | ---------------------------------- |
| `--animate-to-left`     | `to-left 1.1s cubic-bezier(0.22, 1, 0.36, 1) both` | Entrance, `translateX(1.6rem)` → 0 |
| `--animate-to-top`      | `to-top 1.1s cubic-bezier(0.22, 1, 0.36, 1) both`  | Entrance, `translateY(1.6rem)` → 0 |
| `--animate-dot-bounce`  | `dot-bounce 2.1s ease-in-out infinite`             | Three-dot divider                  |
| `--transition-duration` | `300ms`                                            | Hover and press transitions        |
| `--ease-interactive`    | `cubic-bezier(0.22, 1, 0.36, 1)`                   | `Button`, ghost pill and tooltip   |

Keyframes: `to-left`, `to-top` (opacity 0 → 1 with the translate), `dot-bounce` (25 %: `translateY(-0.3rem) scale(1.3)`,
55 %: `scale(0.85)`).

- Reveal on scroll: `direction` `up | left | right | down | scaleUp`, `once: true`, viewport margin `-100px`. Use
  `direction="up"` for vertical page content, stagger via `delay` (0.16, 0.32, 0.44).
- Reveal motion is a glide, not a spring: 1.8 s, expo-out `cubic-bezier(0.16, 1, 0.3, 1)`, 20 px travel, no overshoot.
  Opacity finishes earlier (0.75 × duration, `ease`) so content is readable while it settles.
- Page-load entrance utilities: `animate-in-to-top-{ms}` / `animate-in-to-left-{ms}` (1.1 s,
  `cubic-bezier(0.22, 1, 0.36, 1)`, 1.6 rem travel). They run only while animations are on
  (`html[data-theme-animations='on']`) and under `prefers-reduced-motion: no-preference`.
- Drawer (floating bottom sheet and `xl`+ floating side panel): pure slide from its edge, 700 ms
  `cubic-bezier(0.32, 0.72, 0, 1)`; the backdrop fades with it. No scale or fade on the panel itself: scaling a panel
  that holds small controls (the close icon) makes them shimmer and jump while it settles. Swipe-to-dismiss keeps its
  own velocity-based timing.
- Hover/press: `interactive` utility (`transition`, `active:scale-95`); ghost buttons grow a tinted `primary/10` pill
  from `scale-80`.
  `Button` fades color and background, tightens its radius and scales on press in one 300 ms `--ease-interactive`
  (`cubic-bezier(0.22, 1, 0.36, 1)`) transition, so none of them snaps; the ghost pill uses the same duration and curve.
- Tooltip: opacity, `scale` 0.95 → 1 and a 4 px drift from the trigger side, 300 ms `--ease-interactive` in, 200 ms
  `ease-in-out` out. Specs in §10.
- Default animation setting: enabled (Default theme), spring, 0.24 s delay, 0.4 s duration. Users can switch animations
  off or on in every theme; the Wireframe theme starts with them off. Off means no reveal, no typewriter intro, no
  bounce or pulse, and no hover transitions. CSS (`html[data-theme-animations='off'] [data-animate]`) shows
  reveal content in its final state before and after hydration; `AnimationsProvider` is only the JS fallback that
  stops `motion` from running. One base rule (`html[data-theme-animations='off']` on `*`, `::before`, `::after`) zeroes
  `transition-duration` and `transition-delay` with `!important`, so every hover, press and focus change (buttons, the
  ghost pill, links, brand rows, avatar) and the overlay slides land in one frame; a component needs no gate of
  its own.
- `<MotionConfig reducedMotion="user">` wraps every reveal. Never bypass it.
- Intro overlay (`TypewriterOverlay`): a full-viewport `background` layer at `z-100` above a page that is already
  rendered. It is skipped with reduced motion, with animations off and without scripting (`[data-intro-cover]` is hidden
  by CSS before first paint), and any key or pointer press dismisses it. `AnimateHold` keeps viewport reveals back while
  it plays, so they still glide in afterwards. Length is unchanged. The frame and its corner marks enter on a
  400 ms and leave on a 450 ms `cubic-bezier(0.22, 1, 0.36, 1)` tween (never a spring: no overshoot, no wobble), and scrolling stays locked until
  that exit ends. The agent switch `NEXT_PUBLIC_AGENT_MODE="true"` (in
  `.env.local`) forces animations off before first paint (the animations-off rule above): no intro and no cover, and
  scroll reveals show their final state at once.

Motion exists to guide attention and confirm interaction. Never for decoration, never looping in content areas (the
three-dot divider bounce is the sanctioned ambient effect).

## 9. Themes

A theme is a combination of **style** × **appearance** × **accent color** × **font size**, persisted in `localStorage`
(`dr-theme*` keys) and applied as classes and `data-*` attributes on `<html>` before first paint
(`themeInitializationScript`).

| Style       | Character                                                                                                 |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| `default`   | "Intense accent UI": rounded, colored, animated. The reference experience.                                |
| `wireframe` | "Sketch-based UI": black/white, handwritten type, square corners, no animation, no shadows. Same content. |

Themes are listed once, in `feature/theme/theme-definitions.ts` (id, label and the defaults for accent, animations,
radius and container width). The selector, the switch, persistence and the pre-paint script read that list; a new theme
is a new entry plus its token block in `globals.css`. Selecting a theme applies its defaults (accent, animations,
radius,
container width); appearance and font size stay. The styles `crazy-color` and `notes` and the Cornell-notes background
were removed.

Wireframe sketch tokens (`:root[data-theme='wireframe']`). The rem-based ones scale with `--sketch-scale`: none 1, small
1.4, medium 1.8, large 2.4.

| Token                            | Value                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------- |
| `--sketch-scale`                 | `1`                                                                             |
| `--sketch-frame-radius`          | `1.5rem 0.25rem 1.25rem 0.25rem / 0.25rem 1.25rem 0.25rem 1.5rem`, each × scale |
| `--sketch-button-radius`         | `0.9rem 0.25rem 0.8rem 0.3rem / 0.3rem 0.8rem 0.25rem 0.9rem`, each × scale     |
| `--sketch-button-outline-radius` | `0.3rem 0.85rem 0.25rem 0.9rem / 0.85rem 0.25rem 0.9rem 0.3rem`, each × scale   |
| `--sketch-blob-radius`           | `52% 48% 55% 45% / 48% 54% 46% 52%`                                             |
| `--sketch-blob-outline-radius`   | `46% 54% 47% 53% / 55% 45% 53% 47%`                                             |
| `--sketch-pill-radius`           | `2.1rem 1.9rem 2rem 1.8rem / 2rem 2.1rem 1.8rem 2rem`                           |
| `--sketch-pill-outline-radius`   | `1.8rem 2.1rem 1.9rem 2.1rem / 2.1rem 1.8rem 2.1rem 1.9rem`                     |
| `--sketch-knob-radius`           | `60% 40% 56% 44% / 44% 58% 42% 56%`                                             |
| `--sketch-hr-line`               | SVG mask: uneven pencil line plus a thin echo, stretches horizontally           |
| `--sketch-quote-bar`             | SVG mask: uneven double pencil stroke, stretches vertically                     |

Rules:

- Wireframe media: every `img` and `svg` (photos, project previews, logos, interface icons) is grayscale
  while the accent is the neutral one (the Wireframe start), through one filter rule in `globals.css` (`img`, `svg`, `iframe`). A picked color
  accent (blue, violett, orange) turns the filter off, so media show their colors. The accent shows on text, buttons
  and links. Never use
  `grayscale-0` or another filter utility on any other image: a utility beats the base rule.
- Structure differs by tokens and `html[data-theme=…]` selectors, not by forking components.
- Wireframe: `--border` is a faint hairline kept only where a control needs an edge (toggle outlines use `foreground`);
  groupings read as tone (`muted`), except the drawer panel and its setting groups, which have sketch strokes (see
  Sketch pattern in §10). Drop shadows are off (`--tw-shadow` is zeroed); focus rings stay.
- Every setting is mirrored to a `data-theme-*` attribute on `<html>` before first paint and on every change; CSS reacts
  in the same frame. Tokens never transition on a theme or setting change.
- Prefer CSS for theme differences (`in-data-[theme=wireframe]:…`, `html[data-theme=…]` selectors). A component may read
  one setting with `useThemeSetting(name)` only when CSS cannot express the difference (for example the intro skips
  typing when animations are off) — keep these minimal.
- Switching to or from Wireframe changes the font (Outfit ↔ Patrick Hand), so text reflows once. This is accepted by
  design: the reflow is the theme change itself, both fonts are already loaded (no late swap), and the browser's
  layout-shift metric ignores shifts after a real click. Synthetic clicks in tests measure about 0.14 on `/` and 0.05 on
  `/selected-works`; that is a test artifact, not a visitor cost.
- State lives in `feature/theme/theme-store.ts`, outside React. Read one value with `useThemeSetting(name)` (re-renders
  only
  on that value), setters with `useThemeActions()`. `useTheme()` returns everything and re-renders on any change.

## 10. Components

Architecture: `src/components/{ui,feature}`. See the READMEs in [`ui`](./src/components/ui/README.md) and
[`feature`](./src/components/feature/README.md). One folder per component with `index.ts` and `types.ts`
where applicable. Imports use the `@/` alias and are grouped ui → feature → lib. Pages in `src/app` compose feature and
ui components.

Dependency rule: `feature` consumes `ui`; `ui` never imports from `feature`. ESLint enforces the dependency rule, the
layer order of imports, the import depth (`local/import-depth`: at most three segments after `@/` in imports, dynamic
imports and re-exports, e.g. `@/components/feature/theme`; go through the folder's `index.ts` barrel) and the feature
file prefix (`npm run lint`, `npm run format`).

### UI (`src/components/ui`)

Baseline, domain-free components: `Button`, `Blockquote`, `ExternalLink`,
`Icon*`, `Term`, `Select` (Base UI listbox: `Button`
trigger with chevron, `bg-background` popup with a 1 px border, check mark on the chosen row; options may carry an
icon), `Tooltip`, `Divider`, `Typewriter`, `TypewriterOverlay`, `Animate`, `ButtonGroup`, `Drawer`, `Container` and `PageTemplate` (h1, hero blockquote and content slot used by
inner pages).

- **Unused components** are deleted, not kept for later: no render left in the UI means the component, its exports and its docs go.
- **Button** — `variant` = `{contained|ghost|text|link}-{primary|foreground|muted}` (+ `contained-white`, the inverted button on a `bg-primary` band: `primary-foreground` fill, `primary` text, so it is white on the color accents and black on the white band of the neutral accent in dark), `size` =
  `tiny | small | medium | large`. Minimum touch target 44 px for `medium`/`large`. The component picks `a`, `Link` or
  `button`, adds the external-link arrow, `rel`, `aria-label` and `title` automatically for `https`, `mailto:`, `tel:`
  and downloads. `prefetch={false}` (internal `href` only) stops Next.js from prefetching a target that is not a
  page, such as `/agent-view`; the prop goes to `Link` and never to the DOM.
- **Tooltip** — Base UI popup, `bg-popover` with a `ring-foreground/10` border, `text-sm`, `rounded-xl`, `z-max`. Opens in 300 ms
  on `--ease-interactive`: fades, grows from 95 % and drifts 4 px away from the trigger; closes the same way back in
  200 ms (`ease-in-out`). The scale starts at the anchor (`--transform-origin`). All motion is `motion-safe:`. `centered` places it in the middle of a large image trigger (project previews), text centered, `pointer-events-none`, scaling from its own middle. In Wireframe it takes the sketch box: `--sketch-button-radius` and a 1.5 px
  `foreground` border instead of the ring, text in Patrick Hand. Used for `Button` with `iconOnly` + `label`. The text
  is an action: a verb plus its
  object ("Switch to Wireframe theme"), see UX_PRINCIPLES.md Tooltip.
- **Blockquote** — accent bar on the left (`before:` element). The author line is upright, never italic. A linked author has no underline; the arrow icon marks the link, and it takes the full `primary` (not `primary-text`). In Wireframe the bar is a hand-drawn pencil stroke (CSS
  mask from `--sketch-quote-bar`) in the same accent color.
- **Button in Wireframe** — `contained-*` buttons get uneven corners and a rotated `foreground` pencil outline
  (`before:` pseudo-element, tokens `--sketch-button-radius` and `--sketch-button-outline-radius`); ghost, text and link
  variants are unchanged.
- **Color swatches in Wireframe** — swatches are wobbly blobs (`--sketch-blob-radius`) with a rotated
  `foreground` pencil outline (`before:` pseudo-element, `--sketch-blob-outline-radius`). Colors and the check mark are unchanged.
- **Sketch pattern in Wireframe (all controls)** — one pencil language: uneven corners plus a `foreground` outline.
  Applied to contained and ghost-hover buttons, color swatches, the avatar photo,
  the `Divider`
  dots, the typewriter frame, the drawer panel (2 px), the tools and technologies drawer
  groups (1.5 px), the `Select` and `Tooltip` popups (1.5 px, `Select` rows with uneven corners), the
  `text-*` button hover
  underline (a masked pencil stroke, `--sketch-hr-line`). Tokens: `--sketch-button-*`, `--sketch-blob-*`, `--sketch-pill-*`, `--sketch-knob-radius`,
  `--sketch-frame-radius`; the rem-based ones (button, frame) scale with `--sketch-scale`, the percentage and capsule
  ones already fill their box. Default is unchanged.
- **ExternalLink** — a link to another site inside text: underlined, `inline` so it wraps with the sentence, 1em arrow
  icon that stays with the last word. `color` = `primary` (default) | `primary-foreground` (on `bg-primary`) |
  `foreground` | `muted`. It takes the size of the surrounding text.
- **Term** — inline word that carries an explanation: a round dotted `primary` underline and a `Tooltip` with the hint
  on hover, focus or click. The dots are a repeating `radial-gradient` tile (about 3 px circles, 6 px pitch, 0.34 × 0.17
  rem,
  `background-repeat: round` so the row ends on a whole dot, `var(--primary)`), not `text-decoration: dotted`, which
  draws square dots in some browsers.
  This is the one sanctioned use of a gradient: it draws dots, it is not a color wash. The dotted accent line marks
  "more here" without looking like a link (links are solid, on hover). Follows the accent in every theme (neutral in
  Wireframe). In Wireframe the dots become the pencil underline (`--sketch-hr-line` mask on an `after:` element,
  `bg-primary`, like the `text-*` button hover); the label does not wrap, so one stroke sits under the whole word.
- **Divider** — the three-dot section break (`ui/divider`, formerly `DotsDivider`). `alignment` = `vertical` (default, stacked dots) | `horizontal` (dots in a row); `dots` = `1 | 3`;
  `animate={false}` turns the bounce off.

### Unordered lists

The default marker is a bar, 10 px wide and 4 px high (`w-2.5 h-1`, 1 px radius), in `primary`, centered on the first
line, with the text 32 px in (`pl-8`). On a `bg-primary` band it takes `primary-foreground`. A nested list shows the bar
outlined. Forced colors paint it `CanvasText`. It applies to every `ul` / `Ul`; layout lists opt out with `list-none` /
`listStyle="none"`.

### Ordered lists

The number stays, in `primary` like the bar (not `primary-text`), semibold with tabular figures, over the same 10 × 4 px `primary` bar as the
unordered list, both on the left edge; the text is 32 px in (`pl-8`), as in the unordered list. Nested numbers continue the
parent's (1.1), bar outlined. `bg-primary` bands, forced colors and opting out work as for unordered lists.

Both list types share their spacing: 16 px above and below (`my-4`), 8 px between items (`space-y-2`), line height
1.75 rem (`leading-7`), text 32 px in. Nested lists start 8 px under the parent text with a 40 px indent.

### Feature (`src/components/feature`)

Domain and feature components, one folder per feature: `header`, `footer`,
`avatar`, `profile-links` (`ProfileLinkGroups`), `skills` (custom agent skills as data and `SkillsList`), `brand`, `tools`, `technologies`, `selected-works`, `socials`, `intro`, `theme`
(registry, store, hooks, tokens and settings UI), `typography` (`H2`, `Ul`, `Ol`), `logo` (`Logo*`), `design-principles` (the seven core design principles as data), `introduction` (introduction page copy, the "About me" copy `getAboutMe`, statements
with optional paragraphs via `IntroductionStatementParagraphs` and the `/api/introduction` JSON builder), `agent-view`
(`AgentViewLink`, markdown builder for `/agent-view`).

File naming: every file in a feature directory is prefixed with the directory name (`tools/tools-data.ts`). Only
`index.ts` is exempt.

- **Avatar** — round photo with a 2 px border (`foreground` in Wireframe, where the photo is a hand-cut blob,
  `--sketch-blob-radius`, instead of a circle); `as` = `Link` (header, links to the
  introduction) | `Image`.

- **FigmaEmbed** — the portfolio's Figma file in Figma's viewer at 16:9, page width with a 16 px gutter up to
  `container-embed` (heading and caption stay on the reading column), 1 px
  `border`, `rounded-2xl`. In Wireframe the frame takes `--sketch-frame-radius` with a 1.5 px `foreground` stroke, and
  the viewer is grayscale like other media. A `figcaption` below (`mt-3`, `text-sm`, muted) says what the file shows. The file URLs are exported there (`FIGMA_FILE_URL`, also used by
  `ProfileLinkGroups`).

### Agent view

`/agent-view` is a route handler, not a styled page: it returns the introduction and selected works content as raw
markdown (`text/plain`) with no layout, theme, CSS or script. Its text comes from the same content modules as the pages
(`introduction-content.ts`, `projects-content.ts`, the data files), so a copy edit shows in both.

`AgentViewLink` (`Button` `ghost-foreground`, `small`: a quiet ghost button, the tinted pill grows on hover like the
links in the home link
section) is the only entry
point. It sits in the footer, centered on its own line directly above the copyright line, at every width and
container-width setting; the header has no link. It is `small` on purpose: a standalone link in a dense, non-primary
context (rule 5); no other target sits within 24 px of it. The footer has no "Résumé" menu (removed; the home
hero links the PDF). The footer no longer shows the framework-version line (Next.js, React, Tailwind CSS) and
uses `pb-6` / `space-y-4` (was `py-12` / `space-y-6`; the top padding is gone, above it sit the `main` bottom padding and a still,
horizontal `Divider`).

### Content API

`/api/introduction` and `/api/selected-works` are route handlers that return the page content as JSON, named like the
pages. They have no layout, theme or script. `buildIntroductionApi` (`feature/introduction`) and `buildSelectedWorksApi`
(`feature/selected-works`) read the same content modules as the pages and `/agent-view`, so a copy edit shows
everywhere. React nodes (logos) stay out; preview images become absolute URLs.

### Variants

Use `cva` + `cn` for variants. Prefer an explicit `variant`/`size` prop over free-form class overrides. `className`
passthrough is for layout (margin, width), not for restyling.

## 11. Imagery and iconography

- Project previews are wide wallpapers (`public/selected-works/*`), shown unframed; `width`/`height` always set; alt
  text
  `"<Title> preview image"`. Every preview, hero or list, is as wide as the panorama width (full width below it); the list copy
  stays in the reading column. Hero imagery uses `preload`.
- In Wireframe all images and SVGs render grayscale while the neutral accent is active, and in color once the visitor
  picks a color accent (see §9). Do not rely on hue alone to tell logos apart.
- Logos are SVG components in `feature/logo`; raster fallbacks sit in `feature/logo/img`. Logos must work in dark mode
  (use `currentColor` or provide a dark variant).
- Icons: Lucide for UI icons (`IconLucide`), Heroicons 16/solid for existing inline arrows. **New icons use the outline
  style** (`@heroicons/react/24/outline`, sized `size-4` or `size-5`, `aria-hidden` when a label is present); do not add
  new solid icons. Outline icons draw a 1.5 stroke in a 24 px box, about 1 px at `size-4`, which reads thin next to
  text: add `stroke-2` (1.33 px at `size-4`). Size via the button (`size-5` at
  medium). Custom conceptual icons (Atomic Design, Flower of Product Engineering, …) are bespoke SVG `ui` components.

### Cursor

The default pointer is replaced by an accent-colored dot (`src/app/cursor.css`, images in generated
`src/app/cursor-tokens.css`). Native CSS cursor images: no JavaScript, no lag. Every image has a 2.5 px ring in the page
background color (`background`) inside a
1.5 px accent ring, so the dot looks cut out of the page, including on the `bg-primary` band. Each state changes the
**silhouette**,
never only the color.

| State                                     | Shape                                      |
| ----------------------------------------- | ------------------------------------------ |
| Default                                   | Dot, 18 px                                 |
| Clickable (`a`, `button`, `.interactive`) | Dot, 24 px (×1.33)                         |
| Pressed (`:active`)                       | Dot, 13 px                                 |
| Text field                                | Vertical pill                              |
| Disabled / `not-allowed`                  | Rounded rectangle with a bar, 60 % opacity |
| `progress` / `wait`                       | Donut                                      |
| `zoom-in` / `zoom-out`                    | Large dot with plus / minus                |
| `grab` / `grabbing`                       | Rounded square, 22 px → 17 px              |

Accent and background are baked into each image (images cannot read CSS variables). One set per accent plus wireframe,
each for light and dark (wireframe core with the neutral accent: black on light, white on dark). A picked color accent
in Wireframe keeps its own cursor; on dark it sits on Wireframe's pure black ring, so the generator adds a block per
color accent for that case.
After changing an accent or `--background` in `globals.css`, update `ACCENTS` / `BACKGROUNDS` in
`scripts/generate-cursor-tokens.mjs` and run
`npm run cursors`. Limits: states swap, they do not animate (cursor images cannot transition); OS pointer-size settings
do not apply to custom images.

## 12. Accessibility

- WCAG AA contrast for text in every theme/accent. Check `primary-foreground` on every accent when adding one.
- Visible focus on all interactive elements (do not remove outlines; Base UI/shadcn patterns use `focus-visible:ring`).
- Everything operable by keyboard; overlays trap focus and close on `Esc` (provided by Base UI primitives).
- Semantic landmarks: `header`, `main`, `footer`, `aside`, `section` + headings in order.
- Icon-only controls get `aria-label`; links that open a new tab say so in `aria-label`/`title`.
- Theme setting changes are announced to screen readers through a polite live region (`ThemeSettingsAnnouncer`) inside
  the drawer.
- Reduced motion honored via `motion-safe:`, `prefers-reduced-motion` and `MotionConfig`.

## 13. Dos and don'ts

**Do**

- Use semantic tokens and Tailwind utilities that resolve to them.
- Wrap page sections in `Container`; reveal them with `Animate`.
- Start new UI as a `ui` component when it is reusable.
- Test in light, dark, all three accents, wireframe, and 90 / 110 % font size.
- Keep one primary action per view visually dominant (`contained-primary`).
- Write short, declarative copy in sentence case.
- Keep `rem`-based sizing so font-size settings scale everything.

**Don't**

- Hard-code hex/rgb/oklch values or px font sizes in components.
- Use theme-specific names (`--blue-bg`); name by role.
- Add shadows, gradients, glass or parallax.
- Stack more than one `bg-primary` full-bleed band on a page.
- Add looping or autoplay motion to content.
- Fork a component per theme; use tokens and `html[data-theme=…]` selectors.
- Color whole paragraphs of body copy `text-muted-foreground` — body text inherits `text-foreground`; muted is for
  supporting text only.
- Use `div` + `onClick` for something that navigates or acts; use `Button`/`Link`.
- Style with inline `style` unless a value is genuinely dynamic.

## 14. Rules (enforced in review)

1. New color, radius, font, duration or width ⇒ add a token in `globals.css` first.
2. New accent ⇒ full `-foreground/-hover/-border` set, mapped in all three places, contrast verified.
3. New component ⇒ correct layer (`ui` or `feature`), `index.ts` barrel, typed props, works in wireframe.
4. New page ⇒ `PageTemplate` (or `Container` sections), `metadata` with a plain page `title` (the root layout template
   makes it `UX Engineer | …, Dominik Rubröder Portfolio`; `openGraph` comes from `pageOpenGraph()` with `seoTitle()`),
   `HeroNavigation` entry if it is top-level. Exception: `/agent-view` is a route handler returning plain
   markdown, so it has no `PageTemplate`, `metadata` or `HeroNavigation` entry (no layout, no `<head>`); its link lives
   in
   the header and footer.
5. Interactive elements ≥ 44 px (`medium`+) on touch layouts; `tiny`/`small` only inside dense, non-primary contexts.
6. Run `npm run format` (Prettier incl. Tailwind class sorting) and `npm run lint` before committing.
7. Every visual decision of lasting effect gets a line in the decision log below.
8. Every new or changed component is cross-theme compatible and follows the documented style patterns (tokens,
   typography, shape, motion, components in §4–§10). Verify it in Default and Wireframe, light and dark, every accent,
   radius setting and 90 / 110 % font size before calling the task done. Differences between themes come from tokens and
   `html[data-theme=…]` selectors, never from forked components. If a needed pattern is not documented, add it here in
   the same change.
9. Accessibility checks are part of every UI task, not a final polish step: contrast in every theme and accent, visible
   focus, keyboard operation, accessible names, semantic landmarks and reduced motion (§12). Run the checks before
   calling a task done and report violations you find.
10. Figma is synced only when the owner instructs it, never automatically (Portfolio file `yGICVbl9clikVNXP2Lkkue`:
    pages `↪ ui`, `↪ features`, `↪ tokens`, mirroring `src/components/{ui,feature}`). A sync leaves code and Figma equal
    in look, variants, props and states, and gives new tokens a Figma variable. If Figma is unreachable, report what is
    out of sync.
11. Every actionable element that is icon-only, image-only or shows 3 characters or fewer gets a `Tooltip` that names
    the action (verb + object), via `Button` `iconOnly` + `label` or `Tooltip` `render`. No native `title` as the only
    label. See UX_PRINCIPLES.md Tooltip.

## 15. Decision log

Newest last. Derived from release history (`Release UI x.y.z`) and the current code. Each Decision and Why cell stays
within 3 lines; detail belongs in the sections above.

| When / version   | Decision                                                                                                                                                                                                                                                                                                                                                            | Why                                                                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Early            | Atomic Design architecture; replaced in 3.0.6 by the `ui` / `feature` split (`feature` consumes `ui`, never the reverse)                                                                                                                                                                                                                                            | Make the portfolio show system thinking. One folder holds all parts of a feature; `ui` stays reusable.                                                                     |
| Early            | Next.js 15 → 16, `framer-motion` → `motion`                                                                                                                                                                                                                                                                                                                         | Stay current; smaller, maintained animation package.                                                                                                                       |
| UI2              | Single narrow reading column as default layout (now 40rem)                                                                                                                                                                                                                                                                                                          | Readability and a calm rhythm; wide layouts only where imagery needs it.                                                                                                   |
| UI2              | Outfit as the one UI typeface; Patrick Hand for sketch accents; JetBrains Mono for code                                                                                                                                                                                                                                                                             | One geometric family keeps hierarchy in size and weight; handwriting adds personality.                                                                                     |
| UI2              | OKLCH tokens, runtime accent switching (blue, violett, orange) and appearance light / dark / system (class-based, `system` default since 3.1)                                                                                                                                                                                                                       | Even colors, visitor control, a live proof of the token architecture. OS preference wins until the visitor chooses; no flash.                                              |
| Projects release | Selected works: one full-bleed `bg-primary` hero project, the rest in a quiet list. `/projects` became `/selected-works` in 3.1                                                                                                                                                                                                                                     | One story first, accent held near 10 %. Title, folder, assets and URL share the same words.                                                                                |
| 2.x              | Wireframe theme, "Sketch-based UI": black and white, Patrick Hand, uneven corners, no shadows, grayscale media while the accent is neutral. A picked color accent turns media and cursor to color                                                                                                                                                                   | Shows the structure under the skin and doubles as a high-contrast, no-motion mode. A color accent signals the wish for color.                                              |
| 2.x              | Theme settings in a `Drawer` (bottom sheet, side panel from `xl`) opened from the header; the custom `Sidebar` is gone. Base UI `Drawer` in a shadcn-style wrapper                                                                                                                                                                                                  | One panel pattern with focus trap, `Esc` and inert background. Accessible primitives, token-driven styling.                                                                |
| 3.0              | Home as a sequence of large statements split by three dots; accent band on the last statement (`py-10`, `sm:py-12`)                                                                                                                                                                                                                                                 | Lead with the philosophy before any detail; the band marks the turning point.                                                                                              |
| 3.0.x            | `Button` matrix `contained / ghost / text / link × primary / foreground / muted`; icon-only buttons take `iconOnly` + `label`                                                                                                                                                                                                                                       | A small orthogonal matrix instead of one-offs. Native `title` is unreachable by keyboard and touch.                                                                        |
| 3.0.x            | `DESIGN.md`, `UX_PRINCIPLES.md`, `CLAUDE.md` / `AGENTS.md` at the repo root                                                                                                                                                                                                                                                                                         | Humans and coding agents share one design source of truth.                                                                                                                 |
| 3.0.6            | `DotsDivider` (`ui`): three dots bounce in sequence, `alignment` and `animate={false}` options; used between statements and projects                                                                                                                                                                                                                                | One punctuation mark across the site; a still variant where motion would distract.                                                                                         |
| 3.0.6            | `Animate` reveals are a 1.8 s expo-out glide, 20 px travel, opacity finishing earlier                                                                                                                                                                                                                                                                               | Spring overshoot and a hard-stopping slide felt jittery.                                                                                                                   |
| 3.0.6, 3.2       | `Drawer` floats inset from the edges and slides in 700 ms, with no scale, fade or height transition. Panel is `rounded-5xl` (new `--radius-5xl`)                                                                                                                                                                                                                    | Scale made the close button jiggle and height re-lays out every frame. A softer sheet matches the rounded controls.                                                        |
| 3.0.6, 3.2       | Custom cursor: accent dot with a paper ring in native CSS images; shape carries state. Wireframe follows the accent                                                                                                                                                                                                                                                 | No JS follower, no lag, no hydration. A shape stays legible where color alone would not.                                                                                   |
| 3.0.6            | Themes come from one registry (`theme-definitions.ts`); every setting is mirrored to `data-theme-*` on `<html>`; state lives in an external store                                                                                                                                                                                                                   | A new theme is one entry. CSS restyles in the same frame and only the control that shows a setting re-renders.                                                             |
| 3.0.6, 3.2       | Animations are one switch in every theme (Wireframe starts off). Off means content at once, no intro or bounce, and one base rule zeroes every CSS transition                                                                                                                                                                                                       | Static by default, never locked. CSS is the source of truth, JS the fallback; new components inherit it.                                                                   |
| 3.0.6, 3.2       | Radius and container width are visitor settings driven by one variable each; the width control left the drawer on 2026-10-22. Wireframe scales its sketch corners with `--sketch-scale`                                                                                                                                                                             | Personal control with no per-component work. The radius setting did nothing in Wireframe before.                                                                           |
| 3.0.6, 3.2       | Dead options removed: `crazy-color`, `notes`, the Cornell background, persona. The neutral swatch joined the accents                                                                                                                                                                                                                                                | No dead styles, state or controls. Black and white is a real choice.                                                                                                       |
| 3.0.6, 3.2       | `Select` is a Base UI listbox with icons and a "Default" tag; its trigger keeps full size while pressed or open; popups use `z-max`                                                                                                                                                                                                                                 | Roles, arrow keys and typeahead for free. The list anchors on pointer down, so a scaled trigger left it narrow and offset.                                                 |
| 3.0.6, 3.2       | Statements and `h1` size fluidly (7.6 em, the width of "orchestration"). One 16 px page gutter (`Container` `px-4`) for header, content, bar and footer                                                                                                                                                                                                             | Fixed steps overflowed at 320–375 px. The old 36 px gutter took a fifth of a 320 px screen.                                                                                |
| 3.0.6            | One Wireframe sketch pattern: uneven corners plus a `foreground` pencil outline on buttons, toggles, swatches, drawer, popups, tooltip, dots, `Hr`, `Term` and avatar                                                                                                                                                                                               | The theme reads as one hand-drawn UI. CSS only; percentage radii fit any size, so few tokens cover all controls.                                                           |
| 3.0.6            | Orange accent darkened to `oklch(0.58 0.237 31.3)`                                                                                                                                                                                                                                                                                                                  | White text on the old orange measured 3.85 : 1; the new value reaches 4.8 : 1.                                                                                             |
| 3.0.6            | `/agent-view` is a route handler returning raw markdown. Its only link is a small ghost button in the footer                                                                                                                                                                                                                                                        | No theme, CSS or script can reach it, so it stays plain. Shared content modules keep pages and agent view in step.                                                         |
| 3.0.6            | Swatches and the animation switch get a 44 px hit area through a transparent `::after`; swatches are 32 px from `sm`                                                                                                                                                                                                                                                | Touch target without changing the look. The 44 px targets overlap by 4 px inside the 8 px gap.                                                                             |
| 3.0.6            | `Button` icons follow the label color; multi-color logos follow it only in Wireframe with the neutral accent. LinkedIn's glyph is a knockout                                                                                                                                                                                                                        | A descendant filter exemption had un-grayed multi-color logos in the neutral Wireframe.                                                                                    |
| 3.0.6            | `PageTemplate` pulls its title block up on `lg`+ (`lg:-mt-6`)                                                                                                                                                                                                                                                                                                       | The `h-24` header plus `pt-8` left the inner-page title about 80 px below the header.                                                                                      |
| 3.1              | Theme drawer chunk loads on idle (at most 2 s) and on hover, focus or press of the trigger. Since 3.2 it uses a plain `import()` and stays mounted closed (`keepMounted`)                                                                                                                                                                                           | `next/dynamic` held the reveal back about 300 ms. A mounted drawer only flips state and slides.                                                                            |
| 3.1              | Inline `Code` chip (muted, hairline, code font), project `notes`, nested responsibilities and global nested list markers (circles, 1.1 numbering)                                                                                                                                                                                                                   | Literal terms must read as literal. Depth shows in marker shape and number path, with no extra markup.                                                                     |
| 3.2              | Figma mirrors the code; syncs run only on request (rule 10, since 3.2.1). Variables follow `globals.css` (`__core`, `theme`, `color`, `radius`, `motion`); text styles and spacing use the Tailwind names                                                                                                                                                           | One source in Figma as in code, with code leading. The owner decides when to sync.                                                                                         |
| 3.2              | Figma follows Wireframe through `theme` modes and boolean layer variables (`wireframe/visible`), approximating sketch shapes with per-corner radii                                                                                                                                                                                                                  | A `theme` variant would double every set. Figma has only circular corners and no outline tilt.                                                                             |
| 3.2              | Storybook, the `Avatar` lightbox and `PageFrame` (crop marks, sketch border) are removed                                                                                                                                                                                                                                                                            | Fewer dependencies and one source less to keep in sync; unused or decorative code.                                                                                         |
| 3.2              | `<body>` carries `text-foreground`; `muted-foreground` is only for supporting text                                                                                                                                                                                                                                                                                  | Body text had no token color since 3.0.6 and fell back to the browser default.                                                                                             |
| 3.2              | Tooltips and icon-only labels are actions (verb + object). Every icon-only, image-only or 3-characters-or-fewer action gets one; no native `title`                                                                                                                                                                                                                  | A tooltip answers "what happens?". The same text is the accessible name.                                                                                                   |
| 3.2              | Key style values: modern, vibrant, themeable                                                                                                                                                                                                                                                                                                                        | One phrase every contributor and doc can repeat.                                                                                                                           |
| 3.2              | The first statement is the home `h1`; titles follow `UX Engineer + <page>, Dominik Rubröder Portfolio` through one root `title.template`; links to `/` say "Introduction"                                                                                                                                                                                           | One heading serves sight and screen readers. One pattern per page title and one word per destination.                                                                      |
| 3.2              | Home hero actions: part of the first statement section (no own component), not sticky. "Selected works" leads, then "Resume". Below `sm` the buttons stack; they reveal with the statement. Profile links sit in the link section                                                                                                                                   | The next step after the claim, with one dominant action. Fits 320 px.                                                                                                      |
| 3.2              | "About me", then the principles, follow the first statement and its actions; statements may hold a blockquote; the intro text is plain paragraphs                                                                                                                                                                                                                   | The working stance comes right after the claim, and the opening reads as one continuous story.                                                                             |
| 3.2              | `Term` (`ui`): round dotted `primary` underline with a tooltip on hover, focus or click; pencil underline in Wireframe; never wraps                                                                                                                                                                                                                                 | Explains a word in place and does not read as a link. A drawn dot tile keeps the dots round in every browser.                                                              |
| 3.2              | Less vertical space: `main` is `pt-3 sm:pt-8` and `pb-8 sm:pb-12`; the footer has no border and only `pb-6`; the footer Résumé menu is gone (`/api/resume` stays). Home pulls its opening dot up                                                                                                                                                                    | The sticky header already adds 16 px, and the last section sat tight on the footer. The résumé is one click on home.                                                       |
| 3.2              | `Button` transitions color, background, radius and scale over 300 ms on `--ease-interactive`                                                                                                                                                                                                                                                                        | Only color transitioned (150 ms), so the radius change and press scale snapped.                                                                                            |
| 3.2              | Drawer close buttons are 44 px high in `rem` (`h-11`)                                                                                                                                                                                                                                                                                                               | They measured 20 px, under rule 5. `rem` keeps them on the font size setting.                                                                                              |
| 3.2              | The intro overlay covers an always-rendered page, ends on any key or pointer press, and is skipped for reduced motion, animations off and without scripting; `AnimateHold` holds reveals back                                                                                                                                                                       | The old intro left an empty `<body>` for crawlers, no-JS and assistive technology, and ignored reduced motion.                                                             |
| 3.2              | The one-time text reflow when switching to or from Wireframe is accepted by design                                                                                                                                                                                                                                                                                  | Outfit and Patrick Hand differ in glyph width. Both are preloaded and real clicks score no layout shift.                                                                   |
| 3.2.1            | Accent text on `background` uses `primary-text` (lighter in dark: 6.2 : 1 or more instead of 3.3–3.8 : 1); `text-primary` stays for text on white                                                                                                                                                                                                                   | The accents fail AA as text on the dark surface. A role token fixes it for every accent without touching fills.                                                            |
| 3.2.1            | Project cards are one `ProjectCard` (`hero`, `list`); preview links are named by a `Tooltip` ("Open <project> in a new tab"), no native `title`; images use the ratio of the real file                                                                                                                                                                              | The page repeated about 100 lines of card markup. Image links are image-only (rule 11). A wrong ratio moved the page by 912 px.                                            |
| 3.2.1            | The seven core design principles (`context` first) are data in `feature/design-principles`, read by the home page, agent view, API and term hints; §1.1 and the UX checklist apply them                                                                                                                                                                             | One source for the words, so page, agent view, API and docs cannot drift. Generative UI gets the same rules as humans.                                                     |
| 3.2.1            | Languages come from `next-intl` (`src/i18n`, `messages/{de,en}.json`): German is the default and has no URL prefix and localized slugs (`/ausgewaehlte-projekte`), English lives under `/en`. Pages sit in `app/[locale]`; route handlers (`/api/*`, `/agent-view`) stay outside and take `?locale=en`. The footer `LanguageSwitcher` (a `Select`) changes language | German is the source language. Old URLs redirect. UI text sits in `messages`, long copy in locale-keyed modules (`get…(locale)`).                                          |
| 3.2.1            | Home "About me": plain `h2` and body paragraphs in the reading column below the first statement, no quote; focus points as a native disc list                                                                                                                                                                                                                       | The story needs words, not chrome; no second band or card.                                                                                                                 |
| 3.2.1            | Statements use line height 1.1 (`--leading-statement`, set by `text-statement`) instead of 1                                                                                                                                                                                                                                                                        | Long German statements read as a wall of text, and descenders could touch umlauts.                                                                                         |
| 3.2.1            | The closing statement, the philosophy blossom (`feature/philosophy`) and `ui` `Tabs` are removed; the accent band ends the statement sequence                                                                                                                                                                                                                       | Owner decision. Unused code goes with the section.                                                                                                                         |
| 3.2.1            | `DrawerTitle` is a `div` with the `.title` style (`text-2xl`), not a page `h2`; `DrawerBody` padding alone separates it from the content                                                                                                                                                                                                                            | The inherited page heading took about 130 px, wrapped, and outweighed the group headings.                                                                                  |
| 3.2.1            | `Drawer` header, body and footer have a 24 px side padding at every width (was 16 px below `xl`)                                                                                                                                                                                                                                                                    | Content sat close to the rounded, inset panel edge on small screens.                                                                                                       |
| 3.2.1            | `BrandList` is a wrapping row at every width, no column grid below `md`                                                                                                                                                                                                                                                                                             | Owner decision: main tools and technologies read as one sequence.                                                                                                          |
| 3.2.1            | The tools and technologies drawers share `BrandGroupList`: 8 px name to card, 24 px between groups, `rounded-xl` cards                                                                                                                                                                                                                                              | Group names floated between title and card, and the drawers differed from the theme settings.                                                                              |
| 3.2.1            | Figma switches the home frames between German (default) and English through the `language` string variable collection (modes `de`, `en`); the hero term underlines are not drawn there                                                                                                                                                                              | One frame per viewport shows both languages. Character styles cannot differ per mode, and bound text drops them.                                                           |
| 3.2.1            | Projects name no company; the meta data is the timeframe                                                                                                                                                                                                                                                                                                            | Owner decision. The work counts.                                                                                                                                           |
| 3.2.1            | `DotsDivider` is renamed to `Divider`; the former `Divider` (`hr`, `dot`, `three-dotted`) is deleted                                                                                                                                                                                                                                                                | One section break in the system, so it takes the plain name.                                                                                                               |
| 3.2.1            | Links in running text (project descriptions and bullets, footer) are one `ExternalLink`: underlined, inline, arrow icon, `primary-text` or `primary-foreground`                                                                                                                                                                                                     | One link style; the underline marks it without color alone.                                                                                                                |
| 3.2.1            | The short rule under the project timeframe is gone, and `ui` `Hr` with it; `Divider` is the only separator component                                                                                                                                                                                                                                                | It separated nothing once cards lost their bullet lists. Unused code goes.                                                                                                 |
| 3.2.1            | The inline `Code` chip, backtick parsing, `--font-code` and the JetBrains Mono font are removed                                                                                                                                                                                                                                                                     | No project text uses inline code any more. Unused code goes.                                                                                                               |
| 3.2.1            | Project stacks are two rows, headline plus a plus button, each with its own `Drawer`; ghost pill only on headline and plus, `logo-knockout` removed                                                                                                                                                                                                                 | Same pattern as the home sections: cards stay about the story, every project behaves the same.                                                                             |
| 3.2.1            | Theme drawer rows: 8 px gap, ghost `Select` triggers pull to the edge (`-mr-3`), group cards `p-4` below `sm`                                                                                                                                                                                                                                                       | "Erscheinungsbild" with "Dunkel" wrapped on the side panel (by 0.3 px) and on phones.                                                                                      |
| 3.2.1            | Winter event removed: snowfall, Santa cap, its toggle, `events` feature, `react-snowfall` and the `dr-theme-event-winter` key                                                                                                                                                                                                                                       | Owner decision. Unused code goes with the feature.                                                                                                                         |
| 3.2.1            | The header palette button switches to the next theme with its defaults; the theme drawer, its controls, `Toggle` and the appearance, font size, radius and animation settings are removed                                                                                                                                                                           | Owner decision: theming in one click, no settings to manage. Unused code goes.                                                                                             |
| 3.2.1            | Header is one row at every width. Below `sm`: avatar 36–40 px, smaller name, 20–24 px swatches, fixed `--header-height`; sticky headings tuck 1 px under it                                                                                                                                                                                                         | Owner decision. A second row cost sticky height. Small swatches keep a 44 px high, 26–32 px wide hit area.                                                                 |
| 3.2.1            | Sticky `h2`: `pt-2 pb-3` (`lg:pt-5`), fluid below `sm`; brand lists have no top margin; the drawer plus adds no heading height; every `h2` shrinks on narrow screens so the longest label fits one line                                                                                                                                                             | The sticky header already pads above, tools sat far from their heading, and headings wrapped on phones.                                                                    |
| 3.2.1            | The project timeframe sits with the stack below the CTA: small label over a semibold value, status as plain text; no disclosure                                                                                                                                                                                                                                     | The value is what visitors read; the label only names it.                                                                                                                  |
| 3.2.1            | Brand logos come from a typed registry keyed by brand name, with generated ids; home brand drawer lists load on demand                                                                                                                                                                                                                                              | Typos fail the build, SVG references stay valid, and logos stay out of the first load.                                                                                     |
| 3.2.1            | The Figma file is embedded below the principles with Figma's own iframe (`FigmaEmbed`), lazy and 16:9                                                                                                                                                                                                                                                               | Owner decision: the system is visible at once, without a click.                                                                                                            |
| 3.2.1            | About me list items may open with a bold lead-in (`leads` in the copy data, `b`, semibold)                                                                                                                                                                                                                                                                          | The topic of a focus point is readable at a glance, without extra headings.                                                                                                |
| 3.2.1            | Every `h1` has line height 1.05 (`--leading-h1`) from the base rule, the home `h1` included; other statements keep 1.1. `PageTemplate` no longer sets `leading-tight` (1.25)                                                                                                                                                                                        | Inner-page titles (60 px) sat looser than the home statement. One value in one place; owner asked for tighter h1 lines.                                                    |
| 3.2.1            | Every project preview on `/selected-works` has one width (panorama, full width below it); list copy stays in the reading column                                                                                                                                                                                                                                     | Owner decision: the work gets the same stage in every card.                                                                                                                |
| 3.2.1            | Tooltips grow from the trigger: fade, 95 % scale and 4 px drift, 300 ms in and 200 ms out; only with motion allowed                                                                                                                                                                                                                                                 | A 150 ms fade popped on and off. The movement shows which control the hint belongs to.                                                                                     |
| 3.2.1            | Home hero is "Design and code speak the same language" again, with its actions below the text. "About me" follows as an `h2` section, then "UX is holistic…" and the principles                                                                                                                                                                                     | Owner decision: the claim leads, and no section is lost.                                                                                                                   |
| 3.2.1            | Home: the gap around a divider is matched to what is visible; sticky `h2` padding and statement line boxes are taken back with negative margins                                                                                                                                                                                                                     | Equal boxes (48 px) still looked larger below the dots.                                                                                                                    |
| 3.2.1            | The `Blockquote` author line is upright, not italic; an author link has no underline                                                                                                                                                                                                                                                                                | Owner decision. The leading dash already marks the attribution.                                                                                                            |
| 3.2.1            | `h1` is about 10 % smaller: `/ 8.4`, max `3.375rem` (was `/ 7.6`, `3.75rem`); statements keep their size                                                                                                                                                                                                                                                            | Owner decision.                                                                                                                                                            |
| 3.2.1            | All four corner marks of the intro typewriter frame are filled `primary` dots, `rounded-full` (two were hollow)                                                                                                                                                                                                                                                     | Owner decision.                                                                                                                                                            |
| 3.2.1            | English is the only language: `next-intl`, `messages/`, locale routing and `LanguageSwitcher` are removed. UI text sits in the components, long copy in modules next to the data. `/en/*`, `/ausgewaehlte-projekte` and `/projects` redirect to the English pages. Replaces the language decisions above                                                            | Owner decision.                                                                                                                                                            |
| 3.2.1            | Unordered lists mark items with a 10 × 4 px `primary` bar instead of the native disc and circle; "About me" is one such list. Replaces the earlier disc list decision                                                                                                                                                                                               | Owner decision: a marker in the accent, the same in every list.                                                                                                            |
| 3.2.1            | Ordered lists show the number in `primary` over the 10 × 4 px `primary` bar                                                                                                                                                                                                                                                                                         | Owner decision: matches the unordered list; the number stays because it carries the order.                                                                                 |
| 3.2.1            | The header theme switch is hidden for now (`SHOW_THEME_SWITCH`); accent swatches stay                                                                                                                                                                                                                                                                               | Owner decision.                                                                                                                                                            |
| 3.2.1            | The Figma viewer is wider than the reading column, up to `container-embed` (120rem); heading and caption stay on the column                                                                                                                                                                                                                                         | Owner decision: the file needs room to be read.                                                                                                                            |
| 3.2.1            | Home lists custom skills below "About me": name and muted text that wraps in full, no cards or bars; published ones link to GitHub                                                                                                                                                                                                                                  | Owner decision: reads like a skill picker, names first.                                                                                                                    |
| 3.2.1            | Custom skills and the Figma file moved to `/selected-works` under "Personal projects"; the projects sit under "Customer projects". Project titles are `h3`, and the hero band has no `z-100`                                                                                                                                                                        | Owner decision: own and customer work sit on one page. Sticky section headings stay above it: the content below each heading is its own stacking context (`relative z-0`). |
| 3.2.1            | `/selected-works` opens with a two-entry table of contents: plain links in the default unordered list, each with a muted outline down arrow                                                                                                                                                                                                                         | The page has two long sections. Personal projects sit far below the fold. No new component.                                                                                |
| 3.2.1            | The header has an icon-only email button (outline envelope, ghost) before the accent swatches                                                                                                                                                                                                                                                                       | Contact is one click from every page.                                                                                                                                      |
| 3.2.1            | Own section before "About me": three `h3` link groups, ghost buttons with icon and label                                                                                                                                                                                                                                                                            | Owner decision: the links are readable by name, not only as hero icons.                                                                                                    |
| 3.2.1            | The external arrow in the custom skills list is the solid Heroicon, `size-5`, muted                                                                                                                                                                                                                                                                                 | Owner decision: the thin outline arrow was too weak.                                                                                                                       |

> When you make a lasting design decision, add a row: _version · decision · why_. Keep Decision and Why within 3 lines
> each, and merge a row into an earlier one it supersedes.

## 16. Known gaps

- axe (best practice): `region` on the portaled select list and the bottom bar. It predates this feature.
- Figma variable limits: `color/primary-hover` of the neutral accent aliases `foreground` (CSS mixes 82 % foreground
  into `background`); `color/primary-muted` is a fixed sRGB blend of the accent at 10 % over the Default background
  (CSS: `bg-primary/10`); `color/hover` keeps its light value in dark mode, as `--hover` does in CSS (unused in code).
  Figma stores sRGB, so out-of-gamut accents (violett, orange, blue) are slightly less saturated than in the browser.
  `viewport` `Size/width` and `Size/height` are device frame sizes (1728, 1512, 744, 320), not code tokens, and
  `size/min-width` and `min-width` (300) have no counterpart in `globals.css`.
- Figma is behind the code: `selected-works-hero` still has the `showDetails` "More" disclosure and a company,
  `selected-works-item` shows a company, `Button` has a `text-white` variant, and `hr`, `code`, `dots-divider` and `divider` keep
  their old names and roles.
- Figma text without a style, on purpose: the "UI" glyph of the `uicolors` brand logo (Inter ExtraBold 80), the cover
  title, the moodboard specimens ("Aa", the Patrick Hand line).
- Figma text in the Wireframe mode is always weight 400: Patrick Hand has one weight and the browser synthesizes bold,
  which Figma cannot do, so headings lose their faux bold there.
- Figma approximates the Wireframe sketch shapes with per-corner circular radii and an outline (see the 3.2 sketch row);
  it does not model the percentage blob, pill and knob radii, the 1 to 6° tilt of the outlines and the knob, the wobble
  blobs of the typewriter corner marks, the pencil crop marks or grayscale media, motion (the `motion` variables hold
  the durations and curves as
  values, but nothing binds to them), the avatar hover scale (drawn as a 106 % size), and the
  non-visual modules (`Animate`, `ScrollToTop`, intro and home copy). The tools and technologies drawers are
  copies of the `drawer` variants, because instances cannot take new children. The `term` underline is a dotted text decoration in Figma, which cannot
  draw the round dot tile; the home frames differ from the page by a few pixels (hero 488 vs 496 on desktop). Project cards are the code component `ProjectCard` (`feature/selected-works`, `variant` `hero | list`)
  and the Figma components `selected-works-item` and
  `selected-works-hero` on `↪ features`. The selected-works frames still draw the list images in
  the reading column at 640 × 366 (code: panorama width), and set the Trodat inline code
  as per-word text nodes.

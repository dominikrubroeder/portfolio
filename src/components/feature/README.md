# Feature

> Dedicated feature and domain related components, for example `tools`, `technologies`, `selected-works`,
> `theme`, `typography`, `logo` or `header`.

Key style values: **modern, vibrant, themeable**. A feature inherits them from `ui` and never overrides them with its own colors, radii or fonts. See [DESIGN.md](../../../DESIGN.md).

## Rules

- One folder per feature. The folder holds everything the feature needs (components, data, types, helpers), so there is
  one single source of truth to look at, edit and expand.
- Every file in a feature directory is prefixed with the directory name: `tools/tools-data.ts`,
  `theme/theme-select.tsx`. Only `index.ts` barrels are exempt. ESLint (`local/component-structure`) enforces this.
- A feature consumes `@/components/ui` components. It builds domain behavior on top of them.
- `ui` never imports from `feature`. Dependencies only point from `feature` to `ui`. ESLint enforces this.
- Prefer features that do not depend on each other. Import another feature only through its `index.ts`.

> Tip: Once a component is referenced from two different features, this is a sign to make it generic, name it and move
> it to `ui`.

## Content modules and agent view

Copy that appears on a page lives in a data or content file of its feature (`introduction/introduction-content.ts`,
`selected-works/selected-works-content.ts`, `design-principles/design-principles-data.ts`, `footer/footer-content.ts`,
`header/header-content.ts`, plus the existing `*-data` files). Pages and `agent-view/agent-view-markdown.ts` both read
them, so the `/agent-view` markdown cannot drift from the pages. Inline copy in a page that agent view should show moves
to a content module first.

## Theme registry

Themes are listed once in `theme/theme-definitions.ts`: id, label, and the defaults a theme applies when selected (accent,
animations, radius, container width). The selector, the switch, persistence and the pre-paint script read that list.
Adding a theme means one registry entry plus its token block in `src/app/globals.css`.

`theme/theme-switch-button.tsx` is the header button: each click selects the next theme in the registry with that theme's defaults. There is no settings drawer. Keep the barrel (`theme/index.ts`) to what other features use.

Read one setting with `useThemeSetting(name)` (re-renders only when it changes) and setters with `useThemeActions()`.
`useTheme()` re-renders on any change: prefer the narrow hooks.

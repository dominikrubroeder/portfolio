# UI

> Baseline components of the design system. This is the generic component folder.

Key style values: **modern, vibrant, themeable**. A `ui` component shows them through tokens (type, color, radius, motion), so it looks right in every theme, appearance and accent. See [DESIGN.md](../../../DESIGN.md).

Examples: `button`, `badge`, `divider`, `tooltip`, `drawer`, `accordion`, `dialog`, `layout`, `icon`.

## Rules

- A `ui` component is generic and reusable. It knows nothing about a specific feature or domain (tools, projects, …).
- `ui` components never import from `@/components/feature`. Dependencies only point from `feature` to `ui`. ESLint
  enforces this.
- A `ui` component may import other `ui` components.
- Token-driven styling only. React to the active theme and its settings with CSS (`in-data-[theme=…]:…`,
  `[html[data-theme-animations=on]_&]:…`), not with `useTheme`, which lives in `feature/theme`.
- The one exception is animation: `ui/animate` exports `AnimationsProvider` and `useAnimationsEnabled`. `feature/theme`
  renders the provider; `Animate` and `Typewriter` read it to stop JS motion. CSS stays the source of truth.
- `ui/select` wraps the Base UI select (same look as before); an option can carry an `icon` and a `description` (shown
  under its label in the open list); `ui/drawer` is the panel pattern (tools and technologies);
  `ui/accordion` wraps the Base UI accordion for detail that opens in place (project stacks).
- Default to server components. Add `'use client'` only for state, effects, event handlers or browser APIs.

> Tip: When a `ui` component needs feature data or feature components, pass them in via props or `children` instead.

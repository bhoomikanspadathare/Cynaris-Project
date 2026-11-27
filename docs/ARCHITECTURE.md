# CYNARIS Architecture

## Three-layer token model

**Primitives** are the palette: `--cyn-color-primary-500: #4F5DFF`. They never
change between themes. Components never reference them directly.

**Semantic tokens** are roles: `--cyn-action-primary-bg: var(--cyn-color-primary-500)`.
`themes.css` overrides these per theme. This is the only layer components are
allowed to consume.

**Components** style only from semantic tokens. Changing a theme changes one
CSS variable — every component that consumes it follows automatically.

## File responsibilities

| File | Owns |
|---|---|
| `src/styles/brand.css` | Raw primitives — palette, type scale, radii, border widths |
| `src/foundations/tokens.css` | Semantic mappings + spacing / shadow / z-index / motion / breakpoints |
| `src/theme/themes.css` | Per-theme overrides of semantic tokens |
| `src/components/**` | Components. Token-consumers only. |
| `src/dashboard/**` | Layout shell (sidebar, topbar, command palette) |
| `src/pages/**` | Documentation pages |

## Why this layering

Adding a new "brand accent" should be possible without touching any component:
add the primitive, add a semantic role, update the theme override. If the code
needs to change in more than those three files, the abstraction is leaking.

## Theme switching

The theme is applied as `data-theme="light" | "dark"` on `<html>`. `themes.css`
defines both selectors. The `ThemeProvider` React component manages state,
persistence, and system preference detection. An inline script in `index.html`
sets the attribute before first paint to prevent flashes.

## Adding a component

1. Place it in `src/components/<Family>/`.
2. Consume semantic tokens only.
3. Export from family `index.ts` and `src/components/index.ts`.
4. Register a documentation page in `src/dashboard/nav.ts`.
5. Add a test under `__tests__/`.
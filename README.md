
# CYNARIS Design System

> A complete, accessible, production-ready React design system built in 12 structured weeks.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-3-6E9F18?logo=vitest&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

CYNARIS is a professional design system for building consistent, accessible
interfaces at speed. It ships with **50+ typed React components**, a
**three-layer token architecture**, **light and dark themes**, an **interactive
documentation dashboard** with ⌘K search, and a **21-test suite**.

---

## Table of contents

- [Why CYNARIS](#why-cynaris)
- [Quick start](#quick-start)
- [Scripts](#scripts)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [The component library](#the-component-library)
- [Design tokens](#design-tokens)
- [Theming](#theming)
- [Accessibility](#accessibility)
- [Responsiveness](#responsiveness)
- [Testing](#testing)
- [The documentation dashboard](#the-documentation-dashboard)
- [Contributing](#contributing)
- [The 12-week build](#the-12-week-build)
- [Known gaps & roadmap](#known-gaps--roadmap)
- [License](#license)

---

## Why CYNARIS

Every team rebuilds the same buttons, inputs, and modals on every project. Each
rebuild drifts from the last — inconsistent spacing, inconsistent colors,
inconsistent accessibility. Design tokens live in Figma but never make it into
code.

CYNARIS solves this by making **tokens the source of truth, not the stylesheet**:

- Change one semantic token → every component that consumes it updates.
- Switch theme → a token swap, not a rebuild.
- Add a component → it inherits the whole design language for free.

---

## Quick start

```bash
# Clone
git clone https://github.com/bhoomikanspadathare/Cynaris-Project.git
cd Cynaris-Project

# Install
npm install

# Develop
npm run dev
```

Open http://localhost:5173.

No environment variables, no API keys, no backend. This is a pure frontend
project.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server at localhost:5173 |
| `npm run build` | Type-check with `tsc -b` and build for production |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with a coverage report |
| `npm run lint` | Run ESLint |

---

## Architecture

CYNARIS uses a strict three-layer token model. Each layer depends only on the
one above it.

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│   PRIMITIVES    │  →   │  SEMANTIC TOKENS │  →   │   COMPONENTS    │
│                 │      │                  │      │                 │
│  brand.css      │      │  tokens.css      │      │  Button, Input, │
│                 │      │  themes.css      │      │  Modal, Table…  │
│  Raw values:    │      │                  │      │                 │
│  #4F5DFF        │      │  Roles:          │      │  Consume roles  │
│  16px           │      │  --cyn-action-   │      │  only. Never    │
│  8px            │      │  primary-bg      │      │  raw values.    │
└─────────────────┘      └──────────────────┘      └─────────────────┘
```

**The rule:** components may only consume semantic tokens (`--cyn-surface-*`,
`--cyn-text-*`, `--cyn-action-*`). They never reference primitives
(`--cyn-color-primary-500`) directly.

**Why it matters:** switching theme is a token override, not a component
change. Adding a new brand color touches three files, not fifty components.

Full details in [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).

---

## Project structure

```
cynaris/
├── docs/
│   ├── ARCHITECTURE.md          Three-layer token model explained
│   ├── ACCESSIBILITY.md         WCAG 2.2 AA patterns reference
│   ├── SCREENSHOTS.md           Screenshot checklist
│   ├── PRESENTATION.md          Presentation outline
│   ├── SUBMISSION.md            Submission checklist
│   ├── brand/
│   │   └── BRAND_GUIDELINES.md  Logo, palette, typography, principles
│   └── screenshots/             Captured screenshots
│
├── src/
│   ├── brand/                   Logo system (primary, secondary, icon)
│   ├── components/              8 component families
│   │   ├── Button/              7 variants × 3 sizes
│   │   ├── Input/               5 input types
│   │   ├── Form/                7 form controls
│   │   ├── Navigation/          7 navigation primitives
│   │   ├── Layout/              7 layout primitives
│   │   ├── DataDisplay/         8 data-display components
│   │   ├── Overlays/            7 overlay components
│   │   └── Feedback/            6 feedback components
│   │
│   ├── foundations/            Token system (CSS + TS)
│   ├── dashboard/              Shell: sidebar, topbar, ⌘K palette
│   ├── hooks/                  useFocusTrap, useMediaQuery
│   ├── pages/                  9 documentation pages
│   ├── styles/                 Brand CSS (primitives)
│   ├── theme/                  ThemeProvider, ThemeToggle, themes.css
│   ├── test/                   Vitest setup
│   ├── App.tsx                 Root with ThemeProvider + DashboardLayout
│   ├── index.css               Global CSS + imports
│   └── main.tsx                Entry point
│
├── index.html                  No-flash theme bootstrap script
├── vite.config.ts              Vite + Vitest config
├── tsconfig.json               TypeScript config
├── package.json
├── README.md                   This file
├── CONTRIBUTING.md             Contribution guide + PR checklist
├── CHANGELOG.md                Version history
├── PEER_REVIEW.md              Self-conducted audit
└── PROJECT_PROGRESS.md         Week-by-week progress log
```

---

## The component library

**50+ components across 8 families.** Every component is:
- Fully typed with exported prop interfaces
- `forwardRef`-wrapped where it wraps a native form element
- Accessible by default (ARIA, keyboard, labels)
- Themed via semantic tokens only (zero hardcoded colors)

| Family | Components |
|---|---|
| **Button** | Primary, Secondary, Outline, Ghost, Destructive, Icon, Loading; 3 sizes |
| **Input** | Text, Password, Search, Number, Textarea; 3 sizes; error/hint/disabled states |
| **Form** | Checkbox, Radio, RadioGroup, Toggle, Select, MultiSelect, DatePicker, FormMessage |
| **Navigation** | Sidebar, TopBar, Breadcrumbs, Tabs, Pagination, DropdownMenu, MobileNav |
| **Layout** | Container, Grid, Flex, Card, Panel, Divider, ResponsiveColumns |
| **DataDisplay** | Table, Badge, Avatar, StatCard, StatusIndicator, List, Accordion, CodeBlock |
| **Overlays** | Modal, ConfirmDialog, Drawer, Popover, Tooltip, OverlayDropdownMenu, ContextMenu |
| **Feedback** | Toast (+provider), AlertBanner, Progress, Spinner, Skeleton, EmptyState |

Every component is demoed live in the documentation dashboard, with:
- **Preview** tab — the component, rendered and interactive
- **Code** tab — copyable usage example
- **Props** tab — full prop table

---

## Design tokens

The token system lives in three files:

| File | Owns |
|---|---|
| `src/styles/brand.css` | Raw primitives — palette, type scale, radii, border widths |
| `src/foundations/tokens.css` | Semantic roles + spacing, shadow, z-index, motion, breakpoints |
| `src/theme/themes.css` | Per-theme overrides (light + dark) |

### Token groups

| Group | Examples | Count |
|---|---|---|
| Color primitives | `--cyn-color-primary-500`, `--cyn-color-neutral-900` | ~35 |
| Semantic colors | `--cyn-surface-default`, `--cyn-text-primary`, `--cyn-border-strong` | ~40 |
| Typography | `--cyn-font-size-display`, `--cyn-text-h1-size`, `--cyn-font-weight-semibold` | ~30 |
| Spacing | `--cyn-space-1` (4px) through `--cyn-space-24` (96px) | 13 |
| Radii | `--cyn-radius-control`, `--cyn-radius-card`, `--cyn-radius-pill` | 6 |
| Shadows | `--cyn-shadow-xs` through `--cyn-shadow-xl`, `--cyn-shadow-focus` | 7 |
| Z-index | `--cyn-z-dropdown` (100) through `--cyn-z-tooltip` (700) | 9 |
| Motion | `--cyn-duration-fast`, `--cyn-ease-out`, `--cyn-transition-color` | 8 |
| Breakpoints | `--cyn-breakpoint-sm` through `--cyn-breakpoint-2xl` | 5 |

### Token naming convention

```
--cyn-<layer>-<role>-<state>
```

Examples:
- `--cyn-color-primary-500` — palette (primitive)
- `--cyn-surface-default` — background role (semantic)
- `--cyn-action-primary-bg-hover` — interactive state (semantic)
- `--cyn-status-danger-fg` — status feedback (semantic)

Never invent a new token name. If the role you need doesn't exist, propose it in
a PR first. Full naming rules in [`CONTRIBUTING.md`](./CONTRIBUTING.md).

---

## Theming

CYNARIS ships with **light and dark themes**, plus **system preference
detection**.

### How it works

1. `themes.css` defines every semantic token twice — once under
   `[data-theme="light"]` and once under `[data-theme="dark"]`.
2. `ThemeProvider` sets `data-theme` on `<html>` based on:
   - The user's explicit choice (persisted to `localStorage`)
   - Or the OS preference (`prefers-color-scheme`) when set to "system"
3. An **inline bootstrap script in `index.html`** runs before React mounts, so
   the first paint is already correct — no white flash.

### ThemeToggle

Three-state toggle: **light / dark / system**. Available in two variants:
- `segmented` — three buttons, used in the dashboard topbar
- `cycle` — single toggle button, for compact layouts

### Adding a new theme

Add a `[data-theme="mytheme"]` block to `themes.css` overriding the semantic
tokens. No component changes needed.

---

## Accessibility

CYNARIS targets **WCAG 2.2 AA**. Verified items:

- **Focus management** — every overlay (`Modal`, `Drawer`, `CommandPalette`,
  `MobileSidebarDrawer`) traps Tab/Shift+Tab and restores focus on close.
- **Skip link** — first focusable element on every page jumps to `<main>`.
- **Semantic landmarks** — `<header>`, `<nav aria-label>`, `<main id>`, `<aside aria-label>`.
- **Form labels** — every input has an associated `<label>` via `useId()`.
- **Icon-only buttons** — every one has an `aria-label`.
- **Live regions** — toasts use `aria-live="polite"`; alerts use `role="alert"`.
- **Reduced motion** — `prefers-reduced-motion: reduce` drops all animations to 0.01ms.
- **Contrast** — both themes verified at 4.5:1 for body, 3:1 for large text and UI borders.

Full details in [`docs/ACCESSIBILITY.md`](./docs/ACCESSIBILITY.md) and on the
**Accessibility** page inside the app.

---

## Responsiveness

Tested across four viewport tiers:

| Tier | Range | Behavior |
|---|---|---|
| Mobile | 320–767px | Sidebar becomes focus-trapped drawer; grids collapse to 1 column; tables scroll horizontally inside their container |
| Tablet | 768–1023px | 2-column grids; sidebar still hidden |
| Desktop | 1024–1439px | Full sidebar (240px) + topbar layout |
| Large desktop | 1440px+ | Content max-width caps at 1080–1280px |

No horizontal overflow at any width. The dashboard shell collapses below 900px.

---

## Testing

**21 tests passing** across 5 test files, using **Vitest 3** + **React Testing
Library** + **jsdom**.

```bash
npm test              # run once
npm run test:watch    # watch mode
npm run test:coverage # coverage report
```

| Test file | Tests | What it verifies |
|---|---|---|
| `Button/__tests__/Button.test.tsx` | 6 | render, click, disabled, loading, all variants, icon-only aria-label |
| `Input/__tests__/TextInput.test.tsx` | 4 | label association, onChange, error aria-invalid, disabled |
| `Form/__tests__/Checkbox.test.tsx` | 4 | label click toggles, keyboard, controlled checked, error text |
| `Overlays/__tests__/Modal.test.tsx` | 4 | closed = not rendered, open has ARIA, Escape closes, close button |
| `theme/__tests__/ThemeProvider.test.tsx` | 3 | defaults to system, applies data-theme, persists to localStorage |

---

## The documentation dashboard

The app *is* the documentation. Every page is part of a real dashboard shell
with:

- **Fixed sidebar** with 6 groups: Get Started, Foundations, Components,
  Themes, Quality, Docs
- **Sticky topbar** with logo, search, theme toggle, version
- **⌘K command palette** — fuzzy search across all pages, keyboard-navigable
- **DocSection** — every component has Preview / Code / Props tabs
- **CopyButton** — one-click copy for token names and code snippets

Pages included:
1. **Overview** — landing with ⌘K hint
2. **Brand** — logo system, palette, type scale, visual principles
3. **Foundations** — token preview (spacing, colors, shadows, motion, z-index)
4. **Components** — all buttons and inputs
5. **Forms & Nav** — form controls and navigation
6. **Layout & Data** — cards, tables, stats, lists, accordions
7. **Overlays** — modals, drawers, toasts, tooltips, progress
8. **Themes** — light/dark token comparison
9. **Accessibility** — WCAG 2.2 AA status
10. **Responsiveness** — viewport tiers and fixes

---

## Contributing

See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for:
- Token naming conventions
- How to add a new component (6-step checklist)
- PR checklist (type-check, tests, both themes, 4 viewports, keyboard)

Quick version:
1. Place component in `src/components/<Family>/`.
2. Consume semantic tokens only — no hardcoded colors.
3. Export from family `index.ts` and `src/components/index.ts`.
4. Register a page in `src/dashboard/nav.ts`.
5. Write a test under `__tests__/`.
6. Run `npx tsc --noEmit && npm test && npm run build`.

---

## The 12-week build

CYNARIS was built in 12 verifiable increments. Every week shipped working code
and passed its own completion criteria.

| Week | Focus | Deliverables |
|---|---|---|
| 1 | Initialization | Vite + React + TS, Tailwind, ESLint, Git |
| 2 | Brand identity | Logo system, palette, typography, radii |
| 3 | Design tokens | Primitives → semantic layer, spacing, shadows, z-index |
| 4 | Buttons & inputs | 7 button variants × 3 sizes, 5 input types |
| 5 | Forms & navigation | Checkbox, Radio, Toggle, Select, Sidebar, Tabs, Pagination |
| 6 | Layout & data | Container, Grid, Card, Table, Badge, StatCard, Accordion |
| 7 | Overlays & feedback | Modal, Drawer, Toast, Tooltip, Progress, Skeleton |
| 8 | Dark mode | ThemeProvider, ThemeToggle, system detection, no-flash bootstrap |
| 9 | Dashboard | Sidebar shell, ⌘K palette, DocSection, CopyButton |
| 10 | A11y & responsive | Focus trap, skip link, mobile drawer, WCAG audit |
| 11 | Docs & testing | README, CONTRIBUTING, 21 tests, peer review |
| 12 | Final polish | Screenshots, presentation, submission package |

Full progress log in [`PROJECT_PROGRESS.md`](./PROJECT_PROGRESS.md).

---

## Known gaps & roadmap

Documented honestly in [`PEER_REVIEW.md`](./PEER_REVIEW.md):

- **Storybook** — not installed. The documentation dashboard serves the same
  purpose (per-component preview + props table). Can be added with
  `npx storybook@latest init`.
- **axe-core** — manual audit done; automated CI check is on the roadmap.
- **Visual regression** — no Chromatic/Playwright snapshots yet.
- **npm package** — components are importable within the repo; publishing to
  `@cynaris/components` is the next step.

---

## License

MIT — free to use, modify, and distribute.

---

Built as a 12-week frontend engineering project demonstrating design systems
architecture, component engineering, accessibility, and documentation.
```

---

## 📤 Push to GitHub

Copy the block above into `README.md`, then run:

```powershell
cd D:\Cynaris\cynaris-week1\cynaris
git add README.md
git commit -m "docs: comprehensive README with architecture, components, and roadmap"
git push
```

---

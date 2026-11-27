
---

## 📄 File 3 — `docs\PRESENTATION.md` (CREATE)

**Path:** `D:\Cynaris\cynaris-week1\cynaris\docs\PRESENTATION.md`

```markdown
# CYNARIS — Presentation Outline

10–12 slides. Target: 8–10 minutes speaking, 2 minutes demo.

---

## Slide 1 — Title

**CYNARIS Design System**

> A complete, accessible React design system built in 12 weeks.

Subtitle: React · TypeScript · Vite · Tailwind · 50+ components · Light & Dark

---

## Slide 2 — The Problem

- Teams rebuild the same buttons, inputs, modals on every project.
- Each rebuild drifts from the last — inconsistent spacing, colors, accessibility.
- Design tokens exist in Figma but never make it into code.

**CYNARIS solves this by making tokens the source of truth, not the stylesheet.**

---

## Slide 3 — What CYNARIS is

- 50+ typed React components
- Centralized three-layer token system
- Light + dark themes via token swap
- Documentation dashboard with ⌘K search
- WCAG 2.2 AA targeted
- Tested with Vitest + React Testing Library

---

## Slide 4 — Architecture (the key insight)

Primitives → Semantic tokens → Components
brand.css tokens.css + Button, Input, …
themes.css

text

Changing **one semantic token** updates every component that consumes it. Switching theme is a token swap — no component code touched.

**Example:** `--cyn-action-primary-bg` in light is `#4F5DFF`, in dark it's `#6E7BFF`. Every primary button follows.

---

## Slide 5 — The 12-week journey

| Weeks | Focus |
|---|---|
| 1–3 | Environment, brand identity, token architecture |
| 4–5 | Buttons, inputs, forms, navigation |
| 6–7 | Layout, data display, overlays, feedback |
| 8 | Dark mode + theme management |
| 9 | Dashboard shell + command palette |
| 10 | Responsiveness + accessibility audit |
| 11 | Documentation + tests + peer review |
| 12 | Final polish + submission |

Each week shipped a verifiable increment. No week skipped.

---

## Slide 6 — The component library

Screenshot: `06-buttons.png`, `07-inputs.png`, `10-data-display.png` side by side.

- 7 button variants × 3 sizes
- 5 input types with error/loading/disabled states
- 7 form controls, 7 navigation components
- 7 layout primitives, 8 data-display components
- 13 overlays + feedback components

---

## Slide 7 — Dark mode

Screenshot: `13-themes-dark.png`.

- Tokens define light/dark in one file (`themes.css`)
- ThemeProvider handles state + persistence + system preference
- Inline bootstrap script prevents the white flash
- Zero component code changes between themes

---

## Slide 8 — Accessibility

Screenshot: `15-accessibility.png`.

- WCAG 2.2 AA targeted
- Focus trap on every overlay (Modal, Drawer, Command palette)
- Skip-to-main-content link
- Semantic landmarks on every page
- Reduced-motion respected globally
- Every icon-only button has an accessible name

---

## Slide 9 — Responsiveness

Screenshot: `17-mobile-sidebar.png`.

- 320 / 768 / 1024 / 1440 tested
- Sidebar collapses to a focus-trapped drawer below 900px
- Tables scroll horizontally inside their container — no page overflow
- Topbar simplifies below 640px

---

## Slide 10 — Testing + Docs

Screenshot: terminal output of `npm test`.

- 21 tests across Button, Input, Checkbox, Modal, ThemeProvider
- Vitest + React Testing Library + jsdom
- `tsc --noEmit` clean
- `npm run build` passes
- README, CONTRIBUTING, ARCHITECTURE, ACCESSIBILITY, CHANGELOG, PEER_REVIEW

---

## Slide 11 — Demo script (live)

1. **Overview** — "Here's the landing. Note the ⌘K hint."
2. **⌘K** — "Command palette. Type 'but' → Buttons. Enter navigates."
3. **Components → Buttons** — "6 variants, 3 sizes, loading state."
4. **Overlays** — "Open modal. Tab cycles. Escape closes. Focus returns."
5. **Themes** — Toggle dark mode. "Same page, same components, only tokens changed."
6. **Resize to 375px** — "Hamburger appears. Drawer is focus-trapped."

---

## Slide 12 — What I'd do next

- **Storybook** — per-component isolation for visual regression
- **axe-core** — automated a11y audit in CI
- **Visual regression** — Chromatic or Playwright snapshots
- **Published package** — `@cynaris/components` on npm

---

## Closing line

> "CYNARIS is 50+ accessible components, two themes, one token layer, and a
> documentation site — built week by week, verified at every step."
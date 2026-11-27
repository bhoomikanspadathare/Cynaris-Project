# CYNARIS — Brand Guidelines (Week 2)

## 1. Brand Personality

CYNARIS is a design system for serious product teams. The brand is:

- **Precise** — nothing decorative for decoration's sake.
- **Calm** — generous whitespace, restrained color, no visual noise.
- **Confident** — strong typographic hierarchy, decisive contrast.
- **Technical** — built for developers; clarity over flourish.
- **Human** — warm neutrals, soft radii, never cold or clinical.

**We are:** a sharp instrument.
**We are not:** a playful consumer app, a gradient-heavy marketing site,
or a skeuomorphic "dashboard template."

### Brand voice
- Direct, short sentences.
- No exclamation marks in UI copy.
- Verbs over nouns ("Create token" not "Token creation").
- Errors explain the fix, not just the failure.

---

## 2. Logo System

### Primary logo — `CynarisLogoPrimary`
Horizontal lockup: **icon + wordmark**. Use in headers, dashboards,
documentation mastheads. Minimum height: 24px.

### Secondary logo — `CynarisLogoSecondary`
Stacked lockup: icon above wordmark, centered. Use in splash screens,
empty states, presentations, square formats. Minimum width: 96px.

### Brand icon — `CynarisIcon`
Icon-only mark. Use for favicons, app icons, collapsed sidebars,
avatars. Minimum size: 16px.

### Construction
The mark is a **hexagonal "C" aperture**: six-sided outer container
(geometry, structure) with an open right side (accessibility, openness)
and an inner dot (the single source of truth — the token core).

### Clear space
Maintain clear space equal to **25% of the logo height** on all sides.
Nothing may enter this zone.

### Minimum sizes
- Primary logo: 24px height
- Secondary logo: 96px width
- Icon: 16px

### Misuse — do not
- Rotate, skew, or distort the mark
- Apply gradients, shadows, or outlines
- Recolor outside the approved palette
- Place on busy photography without a solid backing
- Recreate the wordmark in a different typeface
- Animate the logo beyond a simple opacity fade

---

## 3. Color Palette

### Primary — Cynaris Indigo
The brand's core. Used for primary actions, active states, focus rings.

| Token | Hex | Use |
|---|---|---|
| `--cyn-color-primary-50`  | `#EEF0FF` | Tinted backgrounds |
| `--cyn-color-primary-100` | `#DCE0FF` | Hover tint |
| `--cyn-color-primary-200` | `#BCC3FF` | Borders on tint |
| `--cyn-color-primary-300` | `#959FFF` | Disabled primary |
| `--cyn-color-primary-400` | `#6E7BFF` | Hover primary |
| `--cyn-color-primary-500` | `#4F5DFF` | **Brand primary** |
| `--cyn-color-primary-600` | `#3A46E0` | Pressed primary |
| `--cyn-color-primary-700` | `#2E37B0` | Text on tint |
| `--cyn-color-primary-800` | `#232A85` | Dark accents |
| `--cyn-color-primary-900` | `#181D5C` | Deep surfaces |

### Secondary — Cynaris Teal
Supporting accent. Used for success-adjacent highlights, data viz,
secondary emphasis. Never for primary CTAs.

| Token | Hex |
|---|---|
| `--cyn-color-secondary-50`  | `#E6FBF6` |
| `--cyn-color-secondary-100` | `#C2F5EA` |
| `--cyn-color-secondary-300` | `#5FDCC2` |
| `--cyn-color-secondary-500` | `#14B89A` |
| `--cyn-color-secondary-700` | `#0B7A66` |
| `--cyn-color-secondary-900` | `#06453A` |

### Neutrals — Cynaris Slate
Warm-leaning gray for all surfaces and text. 50 is lightest.

| Token | Hex | Use |
|---|---|---|
| `--cyn-color-neutral-0`   | `#FFFFFF` | Base surface |
| `--cyn-color-neutral-50`  | `#F7F8FA` | App background |
| `--cyn-color-neutral-100` | `#EEF0F4` | Subtle surface |
| `--cyn-color-neutral-200` | `#DDE1E8` | Borders |
| `--cyn-color-neutral-300` | `#C3C9D4` | Disabled border |
| `--cyn-color-neutral-400` | `#9AA2B1` | Placeholder |
| `--cyn-color-neutral-500` | `#6E7686` | Secondary text |
| `--cyn-color-neutral-600` | `#4F5665` | Body text |
| `--cyn-color-neutral-700` | `#3A404C` | Strong text |
| `--cyn-color-neutral-800` | `#262B34` | Dark surface |
| `--cyn-color-neutral-900` | `#15181E` | Darkest surface |

### Status colors
| Role | 500 | 50 (tint) |
|---|---|---|
| Success | `#1FA97A` | `#E7F7F0` |
| Warning | `#D99A0B` | `#FCF4E0` |
| Danger  | `#D64545` | `#FBEAEA` |
| Info    | `#3A7BD5` | `#E9F1FC` |

---

## 4. Typography

### Typeface
- **Sans (UI):** `Inter` — variable, falls back to system sans.
- **Mono (code/tokens):** `JetBrains Mono`, falls back to `ui-monospace`.

### Type scale (rem, 16px base)
| Token | Size | Line height | Weight | Use |
|---|---|---|---|---|
| `--cyn-font-size-display` | 3rem (48px) | 1.1 | 700 | Hero, brand page |
| `--cyn-font-size-h1` | 2.25rem (36px) | 1.2 | 700 | Page titles |
| `--cyn-font-size-h2` | 1.75rem (28px) | 1.25 | 600 | Section titles |
| `--cyn-font-size-h3` | 1.375rem (22px) | 1.3 | 600 | Sub-sections |
| `--cyn-font-size-h4` | 1.125rem (18px) | 1.4 | 600 | Card titles |
| `--cyn-font-size-body-lg` | 1.0625rem (17px) | 1.6 | 400 | Intro text |
| `--cyn-font-size-body` | 0.9375rem (15px) | 1.6 | 400 | Default body |
| `--cyn-font-size-sm` | 0.8125rem (13px) | 1.5 | 400 | Labels, meta |
| `--cyn-font-size-xs` | 0.75rem (12px) | 1.4 | 500 | Captions, overline |

### Weights
400 regular · 500 medium · 600 semibold · 700 bold. Never below 400 for
UI text.

### Tracking
- Display/H1: `-0.02em`
- Body: `0`
- Overline/XS caps: `+0.06em`

---

## 5. Visual Design Principles

1. **One idea per surface.** Each panel answers one question.
2. **Space is structure.** Use the spacing scale, never arbitrary margins.
3. **Contrast is a feature.** Text must clear WCAG AA (4.5:1 body, 3:1 large).
4. **Borders over shadows.** Flat surfaces, hairline `1px` borders, subtle elevation only for overlays.
5. **Color earns its place.** Primary color marks the one action that matters.
6. **Motion is feedback.** 150ms for state, 250ms for overlays, ease-out. Respect reduced-motion.
7. **No decoration without function.**

---

## 6. Iconography

- **Library:** Lucide React only. Do not mix icon sets.
- **Stroke:** 1.75px default (Lucide default is 2; use 1.75 for a calmer feel).
- **Sizes:** 16 / 20 / 24 / 32px. Default 20px in UI, 24px in nav.
- **Color:** inherits `currentColor`. Icons never carry their own color except status icons.
- **Alignment:** center to the text line-box, `gap: 8px` to label.
- **Accessibility:** decorative icons get `aria-hidden="true"`; icon-only
  buttons require an `aria-label`.
- **Do not:** rotate icons arbitrarily, fill them, or use two icons where one works.

---

## 7. Borders & Radii

### Radius scale
| Token | Value | Use |
|---|---|---|
| `--cyn-radius-none` | 0 | Tables, code blocks |
| `--cyn-radius-sm` | 4px | Badges, tags, inputs (inner) |
| `--cyn-radius-md` | 8px | **Default** — buttons, inputs, cards |
| `--cyn-radius-lg` | 12px | Panels, modals |
| `--cyn-radius-xl` | 16px | Hero cards, empty states |
| `--cyn-radius-full` | 9999px | Pills, avatars, toggles |

Rule: **nested elements use one step smaller** than their parent.

### Border widths
- Hairline: `1px` — the default for all surfaces.
- Emphasis: `2px` — focus rings, selected states.
- Never use borders thicker than `2px`.

### Border color
- Light theme default: `--cyn-color-neutral-200`.
- Dark theme default: a translucent white (`rgba(255,255,255,0.10)`).
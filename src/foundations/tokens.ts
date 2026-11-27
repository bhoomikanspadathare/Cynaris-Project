export const spacing = {
  0: "var(--cyn-space-0)",
  1: "var(--cyn-space-1)",
  2: "var(--cyn-space-2)",
  3: "var(--cyn-space-3)",
  4: "var(--cyn-space-4)",
  5: "var(--cyn-space-5)",
  6: "var(--cyn-space-6)",
  8: "var(--cyn-space-8)",
  10: "var(--cyn-space-10)",
  12: "var(--cyn-space-12)",
  16: "var(--cyn-space-16)",
  20: "var(--cyn-space-20)",
  24: "var(--cyn-space-24)",
} as const;

export const radius = {
  control: "var(--cyn-radius-control)",
  card: "var(--cyn-radius-card)",
  modal: "var(--cyn-radius-modal)",
  pill: "var(--cyn-radius-pill)",
  badge: "var(--cyn-radius-badge)",
} as const;

export const shadow = {
  none: "var(--cyn-shadow-none)",
  xs: "var(--cyn-shadow-xs)",
  sm: "var(--cyn-shadow-sm)",
  md: "var(--cyn-shadow-md)",
  lg: "var(--cyn-shadow-lg)",
  xl: "var(--cyn-shadow-xl)",
  focus: "var(--cyn-shadow-focus)",
} as const;

export const zIndex = {
  base: "var(--cyn-z-base)",
  raised: "var(--cyn-z-raised)",
  dropdown: "var(--cyn-z-dropdown)",
  sticky: "var(--cyn-z-sticky)",
  overlay: "var(--cyn-z-overlay)",
  modal: "var(--cyn-z-modal)",
  popover: "var(--cyn-z-popover)",
  toast: "var(--cyn-z-toast)",
  tooltip: "var(--cyn-z-tooltip)",
} as const;

export const duration = {
  instant: "var(--cyn-duration-instant)",
  fast: "var(--cyn-duration-fast)",
  base: "var(--cyn-duration-base)",
  slow: "var(--cyn-duration-slow)",
} as const;

export const ease = {
  out: "var(--cyn-ease-out)",
  inOut: "var(--cyn-ease-in-out)",
} as const;

export const semanticColor = {
  surface: {
    default: "var(--cyn-surface-default)",
    subtle: "var(--cyn-surface-subtle)",
    muted: "var(--cyn-surface-muted)",
    raised: "var(--cyn-surface-raised)",
    sunken: "var(--cyn-surface-sunken)",
    inverse: "var(--cyn-surface-inverse)",
  },
  text: {
    primary: "var(--cyn-text-primary)",
    secondary: "var(--cyn-text-secondary)",
    tertiary: "var(--cyn-text-tertiary)",
    placeholder: "var(--cyn-text-placeholder)",
    disabled: "var(--cyn-text-disabled)",
    inverse: "var(--cyn-text-inverse)",
    onPrimary: "var(--cyn-text-on-primary)",
    link: "var(--cyn-text-link)",
  },
  border: {
    subtle: "var(--cyn-border-subtle)",
    default: "var(--cyn-border-default)",
    strong: "var(--cyn-border-strong)",
    focus: "var(--cyn-border-focus)",
    inverse: "var(--cyn-border-inverse)",
  },
} as const;
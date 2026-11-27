export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type BreakpointKey = keyof typeof BREAKPOINTS;

export function minWidth(key: BreakpointKey): string {
  return `(min-width: ${BREAKPOINTS[key]}px)`;
}
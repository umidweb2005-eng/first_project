/**
 * Responsive breakpoints. Mirrors Tailwind's default screens so JS-based
 * responsive logic (see `useBreakpoint`, `useMediaQuery`) stays in sync with
 * CSS. See `docs/LAYOUT_STANDARD.md`.
 */

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type Breakpoint = keyof typeof breakpoints;

/** Media query strings for `matchMedia`. */
export const mediaQuery = {
  sm: `(min-width: ${breakpoints.sm}px)`,
  md: `(min-width: ${breakpoints.md}px)`,
  lg: `(min-width: ${breakpoints.lg}px)`,
  xl: `(min-width: ${breakpoints.xl}px)`,
  "2xl": `(min-width: ${breakpoints["2xl"]}px)`,
} as const;

/** Below this width the sidebar collapses to an off-canvas drawer. */
export const MOBILE_BREAKPOINT = breakpoints.lg;

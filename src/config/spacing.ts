/**
 * Spacing scale (in rem). Aligned with Tailwind's default 4px base unit, with
 * a few named semantic aliases for layout regions. Apple-like generous spacing
 * for content, tighter density for data tables.
 *
 * See `docs/LAYOUT_STANDARD.md`.
 */

/** Base unit in pixels. All spacing is a multiple of this. */
export const SPACING_BASE = 4;

export const spacing = {
  0: "0rem",
  px: "1px",
  0.5: "0.125rem",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
} as const;

/** Semantic layout dimensions used across the app shell. */
export const layout = {
  /** Expanded sidebar width. */
  sidebarWidth: "16rem", // 256px
  /** Collapsed (icon-only) sidebar width. */
  sidebarWidthCollapsed: "4rem", // 64px
  /** Top navbar height. */
  navbarHeight: "3.5rem", // 56px
  /** Page header height (approx, content may grow). */
  pageHeaderHeight: "4rem", // 64px
  /** Max readable content width for forms / settings. */
  contentMaxWidth: "80rem", // 1280px
  /** Horizontal gutter for page content. */
  contentGutter: "1.5rem", // 24px
} as const;

export type SpacingToken = keyof typeof spacing;

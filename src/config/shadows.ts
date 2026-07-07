/**
 * Elevation / shadow tokens. Soft, low-opacity shadows for a clean enterprise
 * look (no heavy drop shadows, no glow). Mirrors the `boxShadow` scale in
 * `tailwind.config.ts`. See `docs/DESIGN_SYSTEM.md`.
 */

export const shadows = {
  none: "none",
  xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  sm: "0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.08)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.08)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.08)",
  xl: "0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.08)",
} as const;

/** Semantic elevation levels mapped to the shadow scale. */
export const elevation = {
  /** Flat surfaces (cards at rest). */
  flat: shadows.xs,
  /** Raised surfaces (hover cards, dropdowns). */
  raised: shadows.sm,
  /** Floating surfaces (popovers, menus). */
  floating: shadows.md,
  /** Overlays (dialogs, drawers). */
  overlay: shadows.lg,
} as const;

export type ShadowToken = keyof typeof shadows;

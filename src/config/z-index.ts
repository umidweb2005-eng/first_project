/**
 * Z-index tokens — the single source of truth for stacking order.
 *
 * All layered/overlay UI must reference these semantic layers (via the matching
 * Tailwind `z-*` utilities wired in `tailwind.config.ts`) rather than
 * hardcoding arbitrary numbers. This keeps the stacking context predictable as
 * the app grows. See `docs/DESIGN_TOKENS.md`.
 *
 * Ordering (low → high):
 *   base < docked < sticky < banner < overlay < popover < toast < tooltip
 */
export const zIndex = {
  /** Behind everything (e.g. decorative backgrounds). */
  hide: -1,
  /** Default content plane. */
  base: 0,
  /** In-flow elevated elements (e.g. sticky table header). */
  docked: 10,
  /** App chrome pinned to the viewport (navbar, sidebar rail). */
  sticky: 30,
  /** Floating in-page bars (e.g. bulk-action bar). */
  banner: 40,
  /** Modal/drawer overlays + their scrims. */
  overlay: 50,
  /** Popovers, dropdowns, selects, context menus. */
  popover: 60,
  /** Toasts / notifications. */
  toast: 70,
  /** Tooltips always sit on top. */
  tooltip: 80,
} as const;

export type ZIndexToken = keyof typeof zIndex;

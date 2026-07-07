/**
 * Icon size tokens (in pixels) — the canonical sizes for Lucide icons across
 * the app. Prefer these over ad-hoc `size-*` values so icon sizing stays
 * consistent with the type scale and control heights.
 *
 * Tailwind mapping (wired in `tailwind.config.ts` as `size-icon-*`):
 *   xs → 12px · sm → 14px · md → 16px · lg → 20px · xl → 24px · 2xl → 32px
 *
 * Note: most controls (Button, menu items, inputs) target `md` (16px) via the
 * `[&_svg]:size-4` convention. See `docs/DESIGN_TOKENS.md`.
 */
export const iconSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  "2xl": 32,
} as const;

export type IconSizeToken = keyof typeof iconSizes;

/** Rem-based values for Tailwind arbitrary usage / inline styles. */
export const iconSizeRem = {
  xs: "0.75rem",
  sm: "0.875rem",
  md: "1rem",
  lg: "1.25rem",
  xl: "1.5rem",
  "2xl": "2rem",
} as const;

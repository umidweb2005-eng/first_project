/**
 * Border-radius tokens. The base `--radius` CSS variable (0.5rem) drives the
 * Tailwind `sm|md|lg|xl` scale in `tailwind.config.ts`. See `docs/DESIGN_SYSTEM.md`.
 */

/** The single source-of-truth base radius, mirrored by `--radius` in CSS. */
export const BASE_RADIUS = "0.5rem";

export const radius = {
  none: "0px",
  sm: "calc(var(--radius) - 4px)",
  md: "calc(var(--radius) - 2px)",
  lg: "var(--radius)",
  xl: "calc(var(--radius) + 4px)",
  "2xl": "1rem",
  full: "9999px",
} as const;

export type RadiusToken = keyof typeof radius;

/**
 * Typography tokens. See `docs/TYPOGRAPHY.md`.
 *
 * The UI font is a system-first stack (loaded via `next/font` as Inter with a
 * system fallback). Monospace is used for IDs, codes, and numeric table cells.
 */

export const fontFamily = {
  sans: "var(--font-sans)",
  mono: "var(--font-mono)",
} as const;

/** Type scale: [fontSize, lineHeight]. Matches tailwind.config.ts. */
export const fontSize = {
  "2xs": ["0.6875rem", "1rem"],
  xs: ["0.75rem", "1rem"],
  sm: ["0.875rem", "1.25rem"],
  base: ["1rem", "1.5rem"],
  lg: ["1.125rem", "1.75rem"],
  xl: ["1.25rem", "1.75rem"],
  "2xl": ["1.5rem", "2rem"],
  "3xl": ["1.875rem", "2.25rem"],
  "4xl": ["2.25rem", "2.5rem"],
} as const;

export const fontWeight = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const letterSpacing = {
  tight: "-0.015em",
  normal: "0em",
  wide: "0.025em",
} as const;

/**
 * Named text roles. Use these Tailwind class recipes for consistent hierarchy.
 * (These are documented recipes, not runtime values.)
 */
export const textRoles = {
  displayLg: "text-4xl font-bold tracking-tight",
  displaySm: "text-3xl font-bold tracking-tight",
  h1: "text-2xl font-semibold tracking-tight",
  h2: "text-xl font-semibold tracking-tight",
  h3: "text-lg font-semibold",
  h4: "text-base font-semibold",
  body: "text-sm font-normal",
  bodyLg: "text-base font-normal",
  label: "text-sm font-medium",
  caption: "text-xs text-muted-foreground",
  code: "font-mono text-sm",
} as const;

export type TextRole = keyof typeof textRoles;

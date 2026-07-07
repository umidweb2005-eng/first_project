/**
 * Color system tokens.
 *
 * These are the *semantic* brand ramps for the ERP. The actual runtime theming
 * is driven by CSS variables in `src/styles/globals.css` (so light/dark can
 * swap without JS). This file exists as the documented source of truth and for
 * places that need raw values in JS/TS (e.g. Recharts series, canvas, emails).
 *
 * See `docs/COLOR_SYSTEM.md` for the full rationale.
 */

export type ColorScale = {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
};

/** Primary — enterprise blue. Used for primary actions, active nav, links. */
export const primary: ColorScale = {
  50: "#eff6ff",
  100: "#dbeafe",
  200: "#bfdbfe",
  300: "#93c5fd",
  400: "#60a5fa",
  500: "#3b82f6",
  600: "#2563eb",
  700: "#1d4ed8",
  800: "#1e40af",
  900: "#1e3a8a",
  950: "#172554",
};

/** Success — green. Positive states, confirmations, healthy metrics. */
export const success: ColorScale = {
  50: "#ecfdf5",
  100: "#d1fae5",
  200: "#a7f3d0",
  300: "#6ee7b7",
  400: "#34d399",
  500: "#10b981",
  600: "#059669",
  700: "#047857",
  800: "#065f46",
  900: "#064e3b",
  950: "#022c22",
};

/** Danger — red. Destructive actions, errors, critical alerts. */
export const danger: ColorScale = {
  50: "#fef2f2",
  100: "#fee2e2",
  200: "#fecaca",
  300: "#fca5a5",
  400: "#f87171",
  500: "#ef4444",
  600: "#dc2626",
  700: "#b91c1c",
  800: "#991b1b",
  900: "#7f1d1d",
  950: "#450a0a",
};

/** Warning — amber. Caution, pending states, non-blocking warnings. */
export const warning: ColorScale = {
  50: "#fffbeb",
  100: "#fef3c7",
  200: "#fde68a",
  300: "#fcd34d",
  400: "#fbbf24",
  500: "#f59e0b",
  600: "#d97706",
  700: "#b45309",
  800: "#92400e",
  900: "#78350f",
  950: "#451a03",
};

/** Info — cyan. Informational callouts, neutral emphasis. */
export const info: ColorScale = {
  50: "#ecfeff",
  100: "#cffafe",
  200: "#a5f3fc",
  300: "#67e8f9",
  400: "#22d3ee",
  500: "#06b6d4",
  600: "#0891b2",
  700: "#0e7490",
  800: "#155e75",
  900: "#164e63",
  950: "#083344",
};

/** Neutral — slate gray. Surfaces, borders, text, backgrounds. */
export const neutral: ColorScale = {
  50: "#f8fafc",
  100: "#f1f5f9",
  200: "#e2e8f0",
  300: "#cbd5e1",
  400: "#94a3b8",
  500: "#64748b",
  600: "#475569",
  700: "#334155",
  800: "#1e293b",
  900: "#0f172a",
  950: "#020617",
};

export const palette = {
  primary,
  success,
  danger,
  warning,
  info,
  neutral,
} as const;

/**
 * Ordered categorical series for charts (Recharts). Kept theme-agnostic and
 * high-contrast so they read well in both light and dark surfaces.
 */
export const chartSeries = [
  primary[500],
  success[500],
  warning[500],
  info[500],
  danger[500],
  primary[300],
  success[700],
  warning[700],
] as const;

export type SemanticColor =
  | "primary"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "neutral";

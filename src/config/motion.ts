/**
 * Motion tokens (semantic layer).
 *
 * `animations.ts` holds the low-level primitives (durations, easings, Framer
 * Motion variants). This module composes them into *named, intent-based*
 * transitions and CSS-friendly values so features never hardcode timing.
 *
 * Always gate non-essential motion on the user's reduced-motion preference
 * (see `useReducedMotion`). The global stylesheet also neutralizes animation
 * under `prefers-reduced-motion: reduce`.
 */
import { duration, easing } from "./animations";

/** Durations expressed in milliseconds (handy for JS timers / CSS strings). */
export const durationMs = {
  instant: 75,
  fast: 150,
  normal: 200,
  slow: 300,
  slower: 500,
} as const;

/** CSS `transition-timing-function` strings. */
export const easingCss = {
  standard: "cubic-bezier(0.4, 0, 0.2, 1)",
  emphasized: "cubic-bezier(0.2, 0, 0, 1)",
  decelerate: "cubic-bezier(0, 0, 0.2, 1)",
  accelerate: "cubic-bezier(0.4, 0, 1, 1)",
} as const;

/** Semantic, intent-based motion presets (seconds + easing array). */
export const motion = {
  /** Micro-interactions: hover, press, focus. */
  interaction: { duration: duration.fast, ease: easing.standard },
  /** Enter/exit of overlays (menus, popovers). */
  overlay: { duration: duration.normal, ease: easing.emphasized },
  /** Page / section transitions. */
  page: { duration: duration.slow, ease: easing.decelerate },
} as const;

export type MotionToken = keyof typeof motion;

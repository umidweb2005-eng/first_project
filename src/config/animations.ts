/**
 * Motion tokens. We keep motion subtle and functional (enterprise, not flashy).
 * Durations are short; easing is standard. Framer Motion variants below are the
 * canonical presets used across overlays, lists, and page transitions.
 *
 * Respect `prefers-reduced-motion` — see `useReducedMotion` / components that
 * consume these should gate on it. See `docs/DESIGN_SYSTEM.md`.
 */
import type { Transition, Variants } from "framer-motion";

/** Durations in seconds. */
export const duration = {
  instant: 0.075,
  fast: 0.15,
  normal: 0.2,
  slow: 0.3,
  slower: 0.5,
} as const;

/** Cubic-bezier easings. */
export const easing = {
  standard: [0.4, 0, 0.2, 1],
  emphasized: [0.2, 0, 0, 1],
  decelerate: [0, 0, 0.2, 1],
  accelerate: [0.4, 0, 1, 1],
} as const;

export const defaultTransition: Transition = {
  duration: duration.normal,
  ease: easing.standard,
};

/** Fade in/out. */
export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: defaultTransition },
  exit: { opacity: 0, transition: { duration: duration.fast } },
};

/** Fade + subtle upward slide — good for page/section entrances. */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: defaultTransition },
  exit: { opacity: 0, y: 8, transition: { duration: duration.fast } },
};

/** Scale + fade — good for popovers / modals. */
export const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1, transition: defaultTransition },
  exit: { opacity: 0, scale: 0.97, transition: { duration: duration.fast } },
};

/** Staggered container for animating lists of children. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.02 },
  },
};

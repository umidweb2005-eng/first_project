"use client";

import { useMediaQuery } from "./use-media-query";

/**
 * useReducedMotion — returns `true` when the user has requested reduced motion
 * (`prefers-reduced-motion: reduce`). Use it to disable or simplify non-essential
 * animations (Framer Motion variants, auto-scrolling, parallax, etc.).
 *
 * The global stylesheet already neutralizes CSS animations/transitions under
 * this preference; this hook lets JS-driven motion honor it too.
 *
 * @example
 * const reduced = useReducedMotion();
 * <motion.div animate={reduced ? undefined : { y: 0 }} />
 */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

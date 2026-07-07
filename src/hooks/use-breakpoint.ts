"use client";

import { breakpoints, mediaQuery, type Breakpoint } from "@/config/breakpoints";
import { useMediaQuery } from "./use-media-query";

/**
 * useBreakpoint — returns whether the viewport is at or above a named
 * breakpoint (matches Tailwind's `min-width` behavior).
 *
 * @example const isLg = useBreakpoint("lg");
 */
export function useBreakpoint(bp: Breakpoint): boolean {
  return useMediaQuery(mediaQuery[bp]);
}

/**
 * useActiveBreakpoint — returns the largest matching breakpoint name, or "base"
 * when below `sm`.
 */
export function useActiveBreakpoint(): Breakpoint | "base" {
  const sm = useMediaQuery(mediaQuery.sm);
  const md = useMediaQuery(mediaQuery.md);
  const lg = useMediaQuery(mediaQuery.lg);
  const xl = useMediaQuery(mediaQuery.xl);
  const xxl = useMediaQuery(mediaQuery["2xl"]);

  if (xxl) return "2xl";
  if (xl) return "xl";
  if (lg) return "lg";
  if (md) return "md";
  if (sm) return "sm";
  return "base";
}

export { breakpoints };

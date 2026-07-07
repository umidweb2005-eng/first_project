"use client";

import { MOBILE_BREAKPOINT } from "@/config/breakpoints";
import { useMediaQuery } from "./use-media-query";

/**
 * useIsMobile — true when the viewport is below the mobile breakpoint (the
 * point at which the sidebar becomes an off-canvas drawer).
 */
export function useIsMobile(): boolean {
  return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
}

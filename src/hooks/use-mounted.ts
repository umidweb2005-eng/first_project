"use client";

import * as React from "react";

/**
 * useMounted — returns `true` only after the component has mounted on the
 * client. Useful to avoid hydration mismatches (e.g. theme-dependent UI).
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return mounted;
}

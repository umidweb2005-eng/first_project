"use client";

import { useTheme as useNextTheme } from "next-themes";
import type { ResolvedTheme, ThemeMode } from "@/types/theme";

/**
 * useTheme — thin, typed wrapper over `next-themes` so components import a
 * single project hook rather than the library directly.
 */
export function useTheme() {
  const { theme, setTheme, resolvedTheme, systemTheme, themes } =
    useNextTheme();

  return {
    /** The user's selected mode: "light" | "dark" | "system". */
    theme: theme as ThemeMode | undefined,
    setTheme: (mode: ThemeMode) => setTheme(mode),
    /** The effective theme after resolving "system". */
    resolvedTheme: resolvedTheme as ResolvedTheme | undefined,
    systemTheme: systemTheme as ResolvedTheme | undefined,
    themes,
    toggle: () =>
      setTheme(resolvedTheme === "dark" ? "light" : "dark"),
  };
}

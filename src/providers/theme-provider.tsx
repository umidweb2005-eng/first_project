"use client";

import type * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>;

/**
 * ThemeProvider — wraps `next-themes` to give us Light / Dark / System with
 * `.dark` class toggling on <html>, no flash of incorrect theme, and system
 * preference syncing.
 *
 * Configured once in the root providers. Consumers use the `useTheme` hook.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}

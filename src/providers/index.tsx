"use client";

import * as React from "react";

import { DialogProvider } from "./dialog-provider";
import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";
import { ToastProvider } from "./toast-provider";

/**
 * AppProviders — the single composition of all client-side providers, mounted
 * once in the root layout. Order matters: Theme (outermost, so Toast can read
 * the resolved theme) → Query → Dialog service → children.
 */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <DialogProvider>
          {children}
          <ToastProvider />
        </DialogProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}

export { ThemeProvider } from "./theme-provider";
export { QueryProvider } from "./query-provider";
export { ToastProvider } from "./toast-provider";
export { DialogProvider, useConfirm } from "./dialog-provider";

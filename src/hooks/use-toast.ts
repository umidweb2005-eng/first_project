"use client";

import { toast as sonnerToast } from "sonner";

/**
 * useToast / toast — the app's toast API. Re-exports Sonner's imperative
 * `toast` with named semantic helpers so usage is consistent app-wide.
 *
 * @example
 * const { toast } = useToast();
 * toast.success("Saved");
 * toast.error("Could not save", { description: "Try again." });
 */
export const toast = Object.assign(
  (message: string, data?: Parameters<typeof sonnerToast>[1]) =>
    sonnerToast(message, data),
  {
    success: sonnerToast.success,
    error: sonnerToast.error,
    warning: sonnerToast.warning,
    info: sonnerToast.info,
    message: sonnerToast.message,
    loading: sonnerToast.loading,
    promise: sonnerToast.promise,
    dismiss: sonnerToast.dismiss,
    custom: sonnerToast.custom,
  }
);

export function useToast() {
  return { toast };
}

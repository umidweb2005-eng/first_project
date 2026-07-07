"use client";

import * as React from "react";
import { readStorage, writeStorage } from "@/lib/utils";

/**
 * useLocalStorage — a `useState`-like hook backed by `localStorage`.
 * SSR-safe, JSON-serialized, and synced across tabs via the `storage` event.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  const [stored, setStored] = React.useState<T>(initialValue);

  // Hydrate from storage after mount (avoids SSR/client mismatch).
  React.useEffect(() => {
    setStored(readStorage<T>(key, initialValue));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const setValue = React.useCallback(
    (value: T | ((prev: T) => T)) => {
      setStored((prev) => {
        const next =
          typeof value === "function"
            ? (value as (p: T) => T)(prev)
            : value;
        writeStorage(key, next);
        return next;
      });
    },
    [key]
  );

  const remove = React.useCallback(() => {
    if (typeof window !== "undefined") window.localStorage.removeItem(key);
    setStored(initialValue);
  }, [key, initialValue]);

  // Cross-tab sync.
  React.useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key && e.newValue != null) {
        try {
          setStored(JSON.parse(e.newValue) as T);
        } catch {
          /* ignore */
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);

  return [stored, setValue, remove];
}

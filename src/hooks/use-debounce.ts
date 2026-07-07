"use client";

import * as React from "react";
import { SEARCH_DEBOUNCE_MS } from "@/lib/constants";

/**
 * useDebounce — returns a debounced copy of `value` that only updates after
 * `delay` ms of no changes. Great for search inputs feeding filters/queries.
 */
export function useDebounce<T>(value: T, delay: number = SEARCH_DEBOUNCE_MS): T {
  const [debounced, setDebounced] = React.useState<T>(value);

  React.useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

/**
 * useDebouncedCallback — returns a stable, debounced version of `callback`.
 */
export function useDebouncedCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  delay: number = SEARCH_DEBOUNCE_MS
): (...args: Args) => void {
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const cbRef = React.useRef(callback);
  cbRef.current = callback;

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  return React.useCallback(
    (...args: Args) => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => cbRef.current(...args), delay);
    },
    [delay]
  );
}

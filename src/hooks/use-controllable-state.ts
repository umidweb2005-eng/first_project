"use client";

import * as React from "react";

/**
 * useControllableState — supports both controlled and uncontrolled component
 * patterns. If `value` is provided, the component is controlled; otherwise it
 * manages its own internal state seeded by `defaultValue`.
 *
 * This is the standard pattern used by our custom interactive components.
 */
export function useControllableState<T>(params: {
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
}): [T | undefined, (next: T) => void] {
  const { value, defaultValue, onChange } = params;
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState<T | undefined>(defaultValue);

  const state = isControlled ? value : internal;

  const setState = React.useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      onChange?.(next);
    },
    [isControlled, onChange]
  );

  return [state, setState];
}

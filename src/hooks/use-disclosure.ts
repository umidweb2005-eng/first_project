"use client";

import * as React from "react";

export interface UseDisclosureReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

/**
 * useDisclosure — tiny open/close/toggle state machine for modals, drawers,
 * popovers, menus, etc.
 */
export function useDisclosure(initial = false): UseDisclosureReturn {
  const [isOpen, setOpen] = React.useState(initial);
  const open = React.useCallback(() => setOpen(true), []);
  const close = React.useCallback(() => setOpen(false), []);
  const toggle = React.useCallback(() => setOpen((v) => !v), []);
  return { isOpen, open, close, toggle, setOpen };
}

"use client";

import * as React from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import { useIsMobile } from "./use-mobile";
import { useLocalStorage } from "./use-local-storage";

export interface SidebarContextValue {
  /** Desktop: whether the sidebar is collapsed to icons. */
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
  toggleCollapsed: () => void;
  /** Mobile: whether the off-canvas drawer is open. */
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
  isMobile: boolean;
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

/** Provider that owns sidebar collapse/mobile state (persisted for desktop). */
export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const [collapsed, setCollapsedState] = useLocalStorage(
    STORAGE_KEYS.sidebarCollapsed,
    false
  );
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Close the mobile drawer whenever we transition to desktop.
  React.useEffect(() => {
    if (!isMobile) setMobileOpen(false);
  }, [isMobile]);

  const value = React.useMemo<SidebarContextValue>(
    () => ({
      collapsed,
      setCollapsed: setCollapsedState,
      toggleCollapsed: () => setCollapsedState((c) => !c),
      mobileOpen,
      setMobileOpen,
      isMobile,
    }),
    [collapsed, setCollapsedState, mobileOpen, isMobile]
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

/** Access sidebar state. Must be used within <SidebarProvider>. */
export function useSidebar(): SidebarContextValue {
  const ctx = React.useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within a <SidebarProvider>");
  return ctx;
}

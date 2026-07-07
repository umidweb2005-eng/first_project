"use client";

import * as React from "react";

import { cn } from "@/lib/cn";
import { layout } from "@/config/spacing";
import { SidebarProvider, useSidebar } from "@/hooks/use-sidebar";
import type { NavSection } from "@/types/navigation";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Navbar, type NavbarProps } from "./navbar";
import { Sidebar } from "./sidebar";

export interface AppShellProps {
  children: React.ReactNode;
  navSections?: NavSection[];
  navbarProps?: NavbarProps;
  className?: string;
}

/** Inner shell (consumes sidebar context). */
function AppShellInner({
  children,
  navSections,
  navbarProps,
  className,
}: AppShellProps) {
  const { collapsed, isMobile, mobileOpen, setMobileOpen } = useSidebar();

  const sidebarWidth = collapsed
    ? layout.sidebarWidthCollapsed
    : layout.sidebarWidth;

  return (
    <div className={cn("flex min-h-svh w-full bg-muted/30", className)}>
      {/* Desktop sidebar (fixed rail) */}
      {!isMobile ? (
        <div
          className="fixed inset-y-0 left-0 z-sticky transition-[width] duration-200"
          style={{ width: sidebarWidth }}
        >
          <Sidebar sections={navSections} />
        </div>
      ) : null}

      {/* Mobile sidebar drawer */}
      {isMobile ? (
        <Drawer open={mobileOpen} onOpenChange={setMobileOpen}>
          <DrawerContent side="left" className="w-72 p-0">
            <DrawerTitle className="sr-only">Navigation</DrawerTitle>
            <Sidebar sections={navSections} className="border-r-0" />
          </DrawerContent>
        </Drawer>
      ) : null}

      {/* Main column */}
      <div
        className="flex min-w-0 flex-1 flex-col transition-[padding] duration-200"
        style={{ paddingLeft: isMobile ? 0 : sidebarWidth }}
      >
        <Navbar {...navbarProps} />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}

/**
 * AppShell — the canonical authenticated application layout: a collapsible
 * sidebar rail, a sticky top navbar, and a scrollable content area. Wrap
 * authenticated route groups with this. Provides sidebar + tooltip context.
 */
export function AppShell(props: AppShellProps) {
  return (
    <TooltipProvider delayDuration={200}>
      <SidebarProvider>
        <AppShellInner {...props} />
      </SidebarProvider>
    </TooltipProvider>
  );
}

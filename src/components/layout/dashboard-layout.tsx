import * as React from "react";

import type { NavSection } from "@/types/navigation";
import { AppShell } from "./app-shell";
import type { NavbarProps } from "./navbar";
import { ContentContainer, type ContentContainerProps } from "./content-container";

export interface DashboardLayoutProps {
  children: React.ReactNode;
  navSections?: NavSection[];
  navbarProps?: NavbarProps;
  /** Width constraint for the inner content container. */
  containerSize?: ContentContainerProps["size"];
}

/**
 * DashboardLayout — AppShell + a standard ContentContainer. This is the layout
 * most authenticated feature pages should use.
 */
export function DashboardLayout({
  children,
  navSections,
  navbarProps,
  containerSize = "lg",
}: DashboardLayoutProps) {
  return (
    <AppShell navSections={navSections} navbarProps={navbarProps}>
      <ContentContainer size={containerSize}>{children}</ContentContainer>
    </AppShell>
  );
}

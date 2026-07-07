import type * as React from "react";

import { AppShell } from "@/components/layout/app-shell";

/**
 * Authenticated app route group layout.
 *
 * Wraps all pages in this group with the AppShell (sidebar + navbar). The inner
 * ContentContainer is applied per-page (or use DashboardLayout) so pages can
 * opt into full-bleed content when needed.
 */
export default function AppGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}

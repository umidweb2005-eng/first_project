/**
 * Global site / app configuration. Central place for app-level metadata and
 * feature-agnostic constants. No business logic here.
 */

export const siteConfig = {
  name: "Warehouse ERP",
  shortName: "Warehouse",
  description:
    "Warehouse ERP platform — frontend foundation and enterprise design system.",
  version: "0.1.0",
  /** Public app URL, overridable via env. */
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  /** Default TanStack Query settings live in the QueryProvider, not here. */
} as const;

export type SiteConfig = typeof siteConfig;

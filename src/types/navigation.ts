/**
 * Navigation types for the sidebar, navbar, and breadcrumbs.
 */
import type { LucideIcon } from "lucide-react";

/** A single navigation item. May contain nested children (one level of nesting
 * is rendered as a collapsible group in the sidebar). */
export interface NavItem {
  /** Stable id (used for keys and active-state matching). */
  id: string;
  title: string;
  /** Route href. Optional for parent items that only group children. */
  href?: string;
  icon?: LucideIcon;
  /** Optional badge (e.g. counts) rendered on the right. */
  badge?: string | number;
  /** Nested items. */
  children?: NavItem[];
  /** Disable interaction. */
  disabled?: boolean;
  /** Render as external link (opens in new tab). */
  external?: boolean;
}

/** A labeled section grouping several nav items. */
export interface NavSection {
  id: string;
  /** Optional section heading shown above the items. */
  label?: string;
  items: NavItem[];
}

/** Breadcrumb segment. */
export interface BreadcrumbSegment {
  label: string;
  href?: string;
}

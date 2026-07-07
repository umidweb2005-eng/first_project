import {
  Boxes,
  LayoutDashboard,
  LifeBuoy,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { NavItem, NavSection } from "@/types/navigation";

/**
 * PLACEHOLDER navigation structure.
 *
 * This demonstrates the sidebar's capabilities (sections, nested items, icons,
 * badges) and gives the shell something to render. It contains NO business
 * logic and links only to foundation routes. Feature teams will replace/extend
 * these entries as real modules (Products, Inventory, Sales, …) are built.
 */
export const primaryNav: NavSection[] = [
  {
    id: "overview",
    items: [
      {
        id: "dashboard",
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    id: "workspace",
    label: "Workspace",
    items: [
      {
        id: "components",
        title: "Components",
        href: "/components",
        icon: Boxes,
        badge: "demo",
      },
      {
        id: "people",
        title: "People",
        icon: Users,
        // Nested example — parents without href act as collapsible groups.
        children: [
          { id: "people-directory", title: "Directory", href: "/people" },
          { id: "people-teams", title: "Teams", href: "/people/teams" },
        ],
      },
    ],
  },
];

export const secondaryNav: NavItem[] = [
  { id: "settings", title: "Settings", href: "/settings", icon: Settings },
  {
    id: "support",
    title: "Support",
    href: "https://example.com/support",
    icon: LifeBuoy,
    external: true,
  },
];

/** Placeholder companies for the navbar company selector. */
export interface Company {
  id: string;
  name: string;
  icon?: LucideIcon;
}

export const placeholderCompanies: Company[] = [
  { id: "acme", name: "Acme Corp" },
  { id: "globex", name: "Globex" },
  { id: "initech", name: "Initech" },
];

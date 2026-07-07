"use client";

import Link from "next/link";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";
import { primaryNav, secondaryNav } from "@/config/navigation";
import type { NavSection } from "@/types/navigation";
import { useSidebar } from "@/hooks/use-sidebar";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { SidebarNavItem } from "./sidebar-nav";

export interface SidebarProps {
  sections?: NavSection[];
  className?: string;
}

/** Brand/logo block at the top of the sidebar. */
function SidebarBrand({ collapsed }: { collapsed: boolean }) {
  return (
    <Link
      href="/dashboard"
      className={cn(
        "flex h-14 items-center gap-2 px-4 font-semibold text-sidebar-foreground",
        collapsed && "justify-center px-0"
      )}
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
        {siteConfig.shortName.charAt(0)}
      </span>
      {!collapsed ? (
        <span className="truncate text-base tracking-tight">
          {siteConfig.name}
        </span>
      ) : null}
    </Link>
  );
}

/**
 * Sidebar — the primary navigation rail. Collapsible to an icon-only rail on
 * desktop (state persisted), supports nested/collapsible menus, icons, badges,
 * and active-route highlighting. On mobile it is rendered inside a Drawer by
 * the AppShell.
 */
export function Sidebar({ sections = primaryNav, className }: SidebarProps) {
  const { collapsed, toggleCollapsed, isMobile } = useSidebar();
  // Inside the mobile drawer we always render the expanded layout.
  const isCollapsed = collapsed && !isMobile;

  return (
    <aside
      data-collapsed={isCollapsed}
      className={cn(
        "flex h-full flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground",
        className
      )}
    >
      <SidebarBrand collapsed={isCollapsed} />
      <Separator className="bg-sidebar-border" />

      <ScrollArea className="flex-1">
        <nav className="flex flex-col gap-4 p-2" aria-label="Primary">
          {sections.map((section) => (
            <div key={section.id} className="space-y-1">
              {section.label && !isCollapsed ? (
                <p className="px-3 pb-1 pt-2 text-2xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {section.label}
                </p>
              ) : null}
              {section.items.map((item) => (
                <SidebarNavItem
                  key={item.id}
                  item={item}
                  collapsed={isCollapsed}
                />
              ))}
            </div>
          ))}
        </nav>
      </ScrollArea>

      <Separator className="bg-sidebar-border" />
      <div className="space-y-1 p-2">
        {secondaryNav.map((item) => (
          <SidebarNavItem key={item.id} item={item} collapsed={isCollapsed} />
        ))}
      </div>

      {!isMobile ? (
        <div className="p-2">
          <Button
            variant="ghost"
            size={isCollapsed ? "icon" : "sm"}
            onClick={toggleCollapsed}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={cn(
              "w-full text-sidebar-foreground/70 hover:bg-sidebar-accent/60",
              !isCollapsed && "justify-start gap-3"
            )}
          >
            {isCollapsed ? (
              <PanelLeftOpen className="size-[1.15rem]" />
            ) : (
              <>
                <PanelLeftClose className="size-[1.15rem]" />
                <span>Collapse</span>
              </>
            )}
          </Button>
        </div>
      ) : null}
    </aside>
  );
}

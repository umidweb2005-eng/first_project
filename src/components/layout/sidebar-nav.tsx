"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/cn";
import type { NavItem } from "@/types/navigation";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/** True if `href` matches the current path (exact for "/", prefix otherwise). */
function useIsActive() {
  const pathname = usePathname();
  return React.useCallback(
    (href?: string) => {
      if (!href) return false;
      if (href === "/") return pathname === "/";
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname]
  );
}

interface SidebarNavItemProps {
  item: NavItem;
  collapsed: boolean;
}

/** A single sidebar entry. Renders a link, an external link, or a nested group. */
export function SidebarNavItem({ item, collapsed }: SidebarNavItemProps) {
  const isActive = useIsActive();
  const hasChildren = !!item.children && item.children.length > 0;
  const groupActive =
    hasChildren && item.children!.some((c) => isActive(c.href));
  const [open, setOpen] = React.useState(groupActive);

  React.useEffect(() => {
    if (groupActive) setOpen(true);
  }, [groupActive]);

  const Icon = item.icon;

  const baseRow =
    "group flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring";

  // --- Leaf link -----------------------------------------------------------
  if (!hasChildren) {
    const active = isActive(item.href);
    const content = (
      <>
        {Icon ? <Icon className="size-[1.15rem] shrink-0" /> : null}
        {!collapsed ? (
          <>
            <span className="flex-1 truncate">{item.title}</span>
            {item.badge != null ? (
              <Badge variant="secondary" className="px-1.5">
                {item.badge}
              </Badge>
            ) : null}
          </>
        ) : null}
      </>
    );

    const className = cn(
      baseRow,
      active
        ? "bg-sidebar-accent text-sidebar-accent-foreground"
        : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
      item.disabled && "pointer-events-none opacity-50",
      collapsed && "justify-center px-0"
    );

    const link = item.external ? (
      <a
        href={item.href}
        target="_blank"
        rel="noreferrer"
        className={className}
        aria-current={active ? "page" : undefined}
      >
        {content}
      </a>
    ) : (
      <Link
        href={item.href ?? "#"}
        className={className}
        aria-current={active ? "page" : undefined}
      >
        {content}
      </Link>
    );

    if (collapsed) {
      return (
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>{link}</TooltipTrigger>
          <TooltipContent side="right">{item.title}</TooltipContent>
        </Tooltip>
      );
    }
    return link;
  }

  // --- Group (nested) ------------------------------------------------------
  // Collapsed groups render their children in a hover tooltip flyout.
  if (collapsed) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>
          <button
            type="button"
            className={cn(
              baseRow,
              "justify-center px-0 text-sidebar-foreground/80 hover:bg-sidebar-accent/60",
              groupActive && "text-sidebar-foreground"
            )}
          >
            {Icon ? <Icon className="size-[1.15rem]" /> : null}
          </button>
        </TooltipTrigger>
        <TooltipContent side="right" className="flex flex-col gap-1 p-1">
          <span className="px-2 py-1 text-xs font-semibold">{item.title}</span>
          {item.children!.map((child) => (
            <Link
              key={child.id}
              href={child.href ?? "#"}
              className={cn(
                "rounded px-2 py-1 text-sm text-background/90 hover:bg-background/10",
                isActive(child.href) && "font-medium text-background"
              )}
            >
              {child.title}
            </Link>
          ))}
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger
        className={cn(
          baseRow,
          "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
          groupActive && "text-sidebar-foreground"
        )}
      >
        {Icon ? <Icon className="size-[1.15rem] shrink-0" /> : null}
        <span className="flex-1 truncate text-left">{item.title}</span>
        <ChevronRight
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-90"
          )}
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
        <ul className="ml-4 mt-1 space-y-1 border-l border-sidebar-border pl-3">
          {item.children!.map((child) => {
            const active = isActive(child.href);
            return (
              <li key={child.id}>
                <Link
                  href={child.href ?? "#"}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors",
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <span className="flex-1 truncate">{child.title}</span>
                  {child.badge != null ? (
                    <Badge variant="secondary" className="px-1.5">
                      {child.badge}
                    </Badge>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}

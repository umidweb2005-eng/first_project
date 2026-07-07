"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";
import type { NavItem } from "@/types/navigation";

export interface SettingsLayoutProps {
  children: React.ReactNode;
  /** Vertical sub-navigation for settings sections. */
  items: NavItem[];
  title?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

/**
 * SettingsLayout — a two-column layout with a sticky vertical sub-nav on the
 * left and content on the right (stacks on mobile). Used for settings and other
 * "section with tabs" areas.
 */
export function SettingsLayout({
  children,
  items,
  title = "Settings",
  description,
  className,
}: SettingsLayoutProps) {
  const pathname = usePathname();

  return (
    <div className={cn("space-y-6", className)}>
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="lg:w-56 lg:shrink-0">
          <nav className="flex gap-1 overflow-x-auto lg:sticky lg:top-20 lg:flex-col">
            {items.map((item) => {
              const active =
                item.href === pathname ||
                (item.href && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.id}
                  href={item.href ?? "#"}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                  )}
                >
                  {item.icon ? <item.icon className="size-4" /> : null}
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

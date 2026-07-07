import * as React from "react";

import { cn } from "@/lib/cn";
import type { BreadcrumbSegment } from "@/types/navigation";
import { Breadcrumbs } from "@/components/navigation/breadcrumb";

export interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Optional breadcrumb trail rendered above the title. */
  breadcrumbs?: BreadcrumbSegment[];
  /** Actions (buttons) rendered on the right, aligned with the title. */
  actions?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

/**
 * PageHeader — the standard page title block: optional breadcrumbs, a title,
 * a description, and right-aligned actions. Use at the top of every page for a
 * consistent header rhythm.
 */
export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
  className,
  children,
}: PageHeaderProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {breadcrumbs && breadcrumbs.length > 0 ? (
        <Breadcrumbs segments={breadcrumbs} />
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          {description ? (
            <p className="max-w-2xl text-sm text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        ) : null}
      </div>
      {children}
    </div>
  );
}

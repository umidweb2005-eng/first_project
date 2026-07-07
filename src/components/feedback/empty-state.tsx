import * as React from "react";
import { Inbox, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/cn";

export interface EmptyStateProps {
  /** Icon shown above the title. Defaults to an inbox. */
  icon?: LucideIcon;
  title: string;
  description?: React.ReactNode;
  /** Primary/secondary actions (e.g. a "Create" button). */
  action?: React.ReactNode;
  className?: string;
  /** Compact spacing for inline/empty-table usage. */
  compact?: boolean;
}

/**
 * EmptyState — shown when a list/table/section has no content. Purely
 * presentational; the caller supplies the action.
 */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
  compact,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center",
        compact ? "gap-2 p-6" : "gap-3 p-12",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-full bg-muted text-muted-foreground",
          compact ? "size-10" : "size-14"
        )}
      >
        <Icon className={compact ? "size-5" : "size-7"} aria-hidden />
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {description ? (
          <p className="mx-auto max-w-sm text-sm text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="mt-2 flex gap-2">{action}</div> : null}
    </div>
  );
}

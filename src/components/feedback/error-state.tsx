import * as React from "react";
import { AlertOctagon, RotateCw } from "lucide-react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

export interface ErrorStateProps {
  title?: string;
  description?: React.ReactNode;
  /** If provided, renders a "Try again" button. */
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
  compact?: boolean;
}

/**
 * ErrorState — a friendly, reusable error panel for failed sections. Not tied
 * to any specific data source; feature code decides when to render it.
 */
export function ErrorState({
  title = "Something went wrong",
  description = "An unexpected error occurred. Please try again.",
  onRetry,
  retryLabel = "Try again",
  className,
  compact,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center text-center",
        compact ? "gap-2 p-6" : "gap-3 p-12",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-full bg-destructive/10 text-destructive",
          compact ? "size-10" : "size-14"
        )}
      >
        <AlertOctagon className={compact ? "size-5" : "size-7"} aria-hidden />
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {description ? (
          <p className="mx-auto max-w-sm text-sm text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {onRetry ? (
        <Button variant="outline" size="sm" onClick={onRetry} leftIcon={<RotateCw />}>
          {retryLabel}
        </Button>
      ) : null}
    </div>
  );
}

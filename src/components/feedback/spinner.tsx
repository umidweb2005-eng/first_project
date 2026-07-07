import * as React from "react";
import { Loader2 } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/cn";

const spinnerVariants = cva("animate-spin text-muted-foreground", {
  variants: {
    size: {
      xs: "size-3",
      sm: "size-4",
      md: "size-5",
      lg: "size-6",
      xl: "size-8",
    },
  },
  defaultVariants: { size: "md" },
});

export interface SpinnerProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof spinnerVariants> {
  /** Accessible label announced to screen readers. */
  label?: string;
}

/** Spinner / LoadingSpinner — indeterminate loading indicator. */
export function Spinner({ size, className, label = "Loading", ...props }: SpinnerProps) {
  return (
    <span role="status" aria-live="polite" className={cn("inline-flex", className)} {...props}>
      <Loader2 className={cn(spinnerVariants({ size }))} aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** Full-region centered spinner, useful as a Suspense/loading fallback. */
export function LoadingOverlay({
  label = "Loading",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex min-h-40 w-full flex-col items-center justify-center gap-3 text-sm text-muted-foreground",
        className
      )}
    >
      <Spinner size="lg" label={label} />
      <span>{label}…</span>
    </div>
  );
}

export { spinnerVariants };

import * as React from "react";

import { cn } from "@/lib/cn";

const maxWidths = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  full: "max-w-none",
} as const;

export interface ContentContainerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Constrain the readable width of the content. */
  size?: keyof typeof maxWidths;
  /** Remove default vertical/horizontal padding. */
  flush?: boolean;
}

/**
 * ContentContainer — the standard page content wrapper. Applies consistent
 * gutters and an optional max readable width. Sits inside the AppShell's main
 * scroll region.
 */
export const ContentContainer = React.forwardRef<
  HTMLDivElement,
  ContentContainerProps
>(({ className, size = "lg", flush, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "mx-auto w-full",
      maxWidths[size],
      !flush && "px-4 py-6 sm:px-6 lg:px-8",
      className
    )}
    {...props}
  >
    {children}
  </div>
));
ContentContainer.displayName = "ContentContainer";

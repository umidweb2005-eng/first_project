"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Visual invalid state (also set aria-invalid). */
  invalid?: boolean;
  /** Content rendered inside the field on the left (e.g. an icon). */
  startAdornment?: React.ReactNode;
  /** Content rendered inside the field on the right. */
  endAdornment?: React.ReactNode;
  /** Wrapper className (when adornments are used). */
  containerClassName?: string;
}

const baseInputClass =
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50";

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      containerClassName,
      type = "text",
      invalid,
      startAdornment,
      endAdornment,
      ...props
    },
    ref
  ) => {
    const invalidClass = invalid
      ? "border-destructive focus-visible:ring-destructive"
      : "";

    if (startAdornment || endAdornment) {
      return (
        <div
          className={cn(
            "relative flex items-center",
            containerClassName
          )}
        >
          {startAdornment ? (
            <span className="pointer-events-none absolute left-3 flex items-center text-muted-foreground [&_svg]:size-4">
              {startAdornment}
            </span>
          ) : null}
          <input
            type={type}
            ref={ref}
            aria-invalid={invalid || undefined}
            className={cn(
              baseInputClass,
              startAdornment && "pl-9",
              endAdornment && "pr-9",
              invalidClass,
              className
            )}
            {...props}
          />
          {endAdornment ? (
            <span className="absolute right-3 flex items-center text-muted-foreground [&_svg]:size-4">
              {endAdornment}
            </span>
          ) : null}
        </div>
      );
    }

    return (
      <input
        type={type}
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(baseInputClass, invalidClass, className)}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input, baseInputClass };

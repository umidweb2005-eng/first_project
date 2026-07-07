import * as React from "react";

import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";

export interface AuthLayoutProps {
  children: React.ReactNode;
  /** Heading above the form card (e.g. "Sign in"). */
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Optional footer (e.g. "Don't have an account? Sign up"). */
  footer?: React.ReactNode;
  className?: string;
}

/**
 * AuthLayout — a centered, distraction-free layout for authentication pages
 * (login, register, reset). Split visual: a branded panel on large screens and
 * a form column. No auth logic — purely presentational.
 */
export function AuthLayout({
  children,
  title,
  subtitle,
  footer,
  className,
}: AuthLayoutProps) {
  return (
    <div className={cn("grid min-h-svh lg:grid-cols-2", className)}>
      {/* Branded panel (hidden on small screens) */}
      <div className="relative hidden flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary-foreground/15">
            {siteConfig.shortName.charAt(0)}
          </span>
          {siteConfig.name}
        </div>
        <blockquote className="space-y-2">
          <p className="text-lg leading-relaxed">
            The operational backbone for modern enterprises — unified, fast, and
            built to scale.
          </p>
          <footer className="text-sm text-primary-foreground/70">
            {siteConfig.name} Platform
          </footer>
        </blockquote>
      </div>

      {/* Form column */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm space-y-6">
          {title || subtitle ? (
            <div className="space-y-2 text-center">
              {title ? (
                <h1 className="text-2xl font-semibold tracking-tight">
                  {title}
                </h1>
              ) : null}
              {subtitle ? (
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              ) : null}
            </div>
          ) : null}

          {children}

          {footer ? (
            <p className="text-center text-sm text-muted-foreground">
              {footer}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

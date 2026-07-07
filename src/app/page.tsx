import Link from "next/link";
import { ArrowRight, Boxes, LayoutDashboard } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

/**
 * Landing page — a simple foundation entry point that links to the demo shell
 * and the component showcase. Not a business page; replace as needed.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-svh flex-col">
      <header className="flex h-14 items-center justify-between px-6">
        <div className="flex items-center gap-2 font-semibold">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            {siteConfig.shortName.charAt(0)}
          </span>
          {siteConfig.name}
        </div>
        <ThemeToggle />
      </header>

      <div className="flex flex-1 items-center justify-center px-6">
        <div className="w-full max-w-2xl space-y-8 text-center">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              Frontend Foundation · v{siteConfig.version}
            </span>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {siteConfig.name} Design System
            </h1>
            <p className="mx-auto max-w-xl text-balance text-muted-foreground">
              A clean, modern, enterprise-grade UI architecture built with
              Next.js, TypeScript, Tailwind, and shadcn/ui. This is the
              permanent foundation all future modules will build on.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/dashboard">
                <LayoutDashboard />
                Open dashboard
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/components">
                <Boxes />
                Component showcase
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}

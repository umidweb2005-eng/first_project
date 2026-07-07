"use client";

import * as React from "react";
import { Filter } from "lucide-react";

import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export interface FilterPanelProps {
  /** Filter controls (selects, checkboxes, date pickers…) supplied by caller. */
  children: React.ReactNode;
  /** Number of active filters, shown as a badge on the trigger. */
  activeCount?: number;
  title?: string;
  description?: string;
  triggerLabel?: string;
  onApply?: () => void;
  onClear?: () => void;
  side?: "left" | "right";
  className?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * FilterPanel — a generic, reusable filter surface presented in a Drawer. It
 * is layout-only: the caller composes the actual filter fields as children and
 * owns their state. Pairs well with the DataTable for advanced filtering beyond
 * the inline faceted filters.
 */
export function FilterPanel({
  children,
  activeCount = 0,
  title = "Filters",
  description,
  triggerLabel = "Filters",
  onApply,
  onClear,
  side = "right",
  className,
  open,
  onOpenChange,
}: FilterPanelProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerTrigger asChild>
        <Button variant="outline" size="sm" leftIcon={<Filter />}>
          {triggerLabel}
          {activeCount > 0 ? (
            <Badge variant="default" className="ml-1 rounded-full px-1.5">
              {activeCount}
            </Badge>
          ) : null}
        </Button>
      </DrawerTrigger>
      <DrawerContent side={side} className={cn("w-full sm:max-w-md", className)}>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          {description ? (
            <DrawerDescription>{description}</DrawerDescription>
          ) : null}
        </DrawerHeader>
        <DrawerBody className="space-y-5 py-2">{children}</DrawerBody>
        <DrawerFooter>
          {onClear ? (
            <Button variant="ghost" onClick={onClear}>
              Clear all
            </Button>
          ) : null}
          {onApply ? <Button onClick={onApply}>Apply filters</Button> : null}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

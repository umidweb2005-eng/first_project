"use client";

import type { Table } from "@tanstack/react-table";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import type { BulkAction } from "@/types/table";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface DataTableBulkActionsProps<TData> {
  table: Table<TData>;
  actions: BulkAction<TData>[];
}

/**
 * A floating action bar that appears when rows are selected, exposing bulk
 * operations on the selected rows.
 */
export function DataTableBulkActions<TData>({
  table,
  actions,
}: DataTableBulkActionsProps<TData>) {
  const selectedRows = table.getFilteredSelectedRowModel().rows;
  const count = selectedRows.length;
  const visible = count > 0;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none fixed inset-x-0 bottom-6 z-banner flex justify-center px-4"
        >
          <div className="pointer-events-auto flex items-center gap-3 rounded-full border bg-popover px-3 py-2 text-popover-foreground shadow-lg">
            <span className="pl-2 text-sm font-medium tabular-nums">
              {count} selected
            </span>
            <Separator orientation="vertical" className="h-5" />
            <div className="flex items-center gap-1">
              {actions.map((action) => (
                <Button
                  key={action.id}
                  variant={action.destructive ? "destructive" : "secondary"}
                  size="sm"
                  leftIcon={action.icon ? <action.icon /> : undefined}
                  onClick={() =>
                    action.onSelect(selectedRows.map((r) => r.original))
                  }
                >
                  {action.label}
                </Button>
              ))}
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Clear selection"
              onClick={() => table.resetRowSelection()}
            >
              <X className="size-4" />
            </Button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

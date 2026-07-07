"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";

import { cn } from "@/lib/cn";
import { DEFAULT_PAGE_SIZE } from "@/lib/constants";
import type { DataTableProps } from "@/types/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/feedback/skeleton";
import { EmptyState } from "@/components/feedback/empty-state";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pagination } from "@/components/navigation/pagination";
import { DataTableBulkActions } from "./data-table-bulk-actions";
import { DataTableRowActions } from "./data-table-row-actions";
import { DataTableToolbar } from "./data-table-toolbar";

/**
 * DataTable — THE standard table for the entire ERP.
 *
 * Built on TanStack Table v8, it provides out of the box:
 *  - Sorting (via sortable column headers)
 *  - Global + faceted filtering
 *  - Pagination (with page-size control)
 *  - Column visibility toggling
 *  - Bulk row selection + floating bulk action bar
 *  - Per-row action menus
 *  - Sticky header, responsive horizontal scroll
 *  - Keyboard accessibility (native table semantics + focusable controls)
 *  - Loading (skeleton) and empty states
 *
 * It is intentionally client-side/data-agnostic: pass `data` + `columns`.
 * Server-side pagination can be layered on later without changing this API's
 * shape (the backend is still under development).
 */
export function DataTable<TData, TValue>({
  columns,
  data,
  enableSearch = true,
  searchPlaceholder = "Search…",
  searchColumnId,
  facetedFilters,
  enableRowSelection = false,
  bulkActions,
  rowActions,
  enableColumnVisibility = true,
  enablePagination = true,
  pageSize = DEFAULT_PAGE_SIZE,
  stickyHeader = true,
  isLoading = false,
  emptyState,
  onRowClick,
  toolbarActions,
  className,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = React.useState("");

  // Compose the final column set: [selection?] + user columns + [actions?].
  const resolvedColumns = React.useMemo<ColumnDef<TData, TValue>[]>(() => {
    const cols: ColumnDef<TData, TValue>[] = [];

    if (enableRowSelection) {
      cols.push({
        id: "__select",
        enableSorting: false,
        enableHiding: false,
        size: 40,
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label="Select all rows"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onClick={(e) => e.stopPropagation()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        ),
      } as ColumnDef<TData, TValue>);
    }

    cols.push(...columns);

    if (rowActions && rowActions.length > 0) {
      cols.push({
        id: "__actions",
        enableSorting: false,
        enableHiding: false,
        size: 48,
        cell: ({ row }) => (
          <div
            className="flex justify-end"
            onClick={(e) => e.stopPropagation()}
          >
            <DataTableRowActions row={row} actions={rowActions} />
          </div>
        ),
      } as ColumnDef<TData, TValue>);
    }

    return cols;
  }, [columns, enableRowSelection, rowActions]);

  const table = useReactTable({
    data,
    columns: resolvedColumns,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
    },
    enableRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getPaginationRowModel: enablePagination
      ? getPaginationRowModel()
      : undefined,
    initialState: {
      pagination: { pageSize, pageIndex: 0 },
    },
  });

  const showToolbar =
    enableSearch ||
    (facetedFilters && facetedFilters.length > 0) ||
    enableColumnVisibility ||
    Boolean(toolbarActions);

  const columnCount = resolvedColumns.length;
  const rows = table.getRowModel().rows;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {showToolbar ? (
        <DataTableToolbar
          table={table}
          enableSearch={enableSearch}
          searchPlaceholder={searchPlaceholder}
          searchColumnId={searchColumnId}
          facetedFilters={facetedFilters}
          enableColumnVisibility={enableColumnVisibility}
          toolbarActions={toolbarActions}
        />
      ) : null}

      <div className="relative overflow-hidden rounded-lg border">
        <div className="max-h-[70vh] overflow-auto">
          <Table aria-busy={isLoading || undefined}>
            <TableHeader
              className={cn(
                stickyHeader &&
                  "sticky top-0 z-docked bg-muted/95 backdrop-blur supports-[backdrop-filter]:bg-muted/80"
              )}
            >
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="hover:bg-transparent">
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      style={{
                        width:
                          header.getSize() !== 150
                            ? header.getSize()
                            : undefined,
                      }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: Math.min(pageSize, 8) }).map((_, i) => (
                  <TableRow key={`skeleton-${i}`} className="hover:bg-transparent">
                    {Array.from({ length: columnCount }).map((__, j) => (
                      <TableCell key={j}>
                        <Skeleton className="h-4 w-full" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : rows.length > 0 ? (
                rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() ? "selected" : undefined}
                    onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                    className={cn(onRowClick && "cursor-pointer")}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={columnCount} className="p-0">
                    {emptyState ?? (
                      <EmptyState
                        title="No results"
                        description="No records match your current filters."
                      />
                    )}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {enablePagination && !isLoading ? (
        <Pagination
          page={table.getState().pagination.pageIndex + 1}
          pageSize={table.getState().pagination.pageSize}
          total={table.getFilteredRowModel().rows.length}
          onPageChange={(p) => table.setPageIndex(p - 1)}
          onPageSizeChange={(size) => table.setPageSize(size)}
        />
      ) : null}

      {enableRowSelection && bulkActions && bulkActions.length > 0 ? (
        <DataTableBulkActions table={table} actions={bulkActions} />
      ) : null}
    </div>
  );
}

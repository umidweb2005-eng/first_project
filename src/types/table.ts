/**
 * Types for the standard DataTable. These wrap/extend TanStack Table so feature
 * teams get a consistent, typed API without importing TanStack internals
 * directly for common cases.
 */
import type * as React from "react";
import type { ColumnDef, Row, Table } from "@tanstack/react-table";
import type { LucideIcon } from "lucide-react";
import type { Option } from "./common";

/** A row action shown in the per-row actions menu. */
export interface RowAction<TData> {
  id: string;
  label: string;
  icon?: LucideIcon;
  /** Invoked with the row's original data. */
  onSelect: (row: TData) => void;
  /** Visually mark as destructive (red). */
  destructive?: boolean;
  /** Conditionally disable per row. */
  disabled?: (row: TData) => boolean;
  /** Insert a separator before this action. */
  separatorBefore?: boolean;
}

/** A bulk action shown when rows are selected. */
export interface BulkAction<TData> {
  id: string;
  label: string;
  icon?: LucideIcon;
  onSelect: (rows: TData[]) => void;
  destructive?: boolean;
}

/** A faceted filter definition for the toolbar filter panel. */
export interface FacetedFilter {
  /** Column id to filter. */
  columnId: string;
  title: string;
  options: Option[];
}

/** Props for the standard DataTable component. */
export interface DataTableProps<TData, TValue = unknown> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  /** Enable the global search input. */
  enableSearch?: boolean;
  searchPlaceholder?: string;
  /** Column id to target with the global search (defaults to global filter). */
  searchColumnId?: string;
  /** Faceted (multi-select) filters shown in the toolbar. */
  facetedFilters?: FacetedFilter[];
  /** Enable row selection checkboxes + bulk actions. */
  enableRowSelection?: boolean;
  bulkActions?: BulkAction<TData>[];
  /** Per-row action menu. */
  rowActions?: RowAction<TData>[];
  /** Enable the column visibility menu. */
  enableColumnVisibility?: boolean;
  /** Enable pagination controls. */
  enablePagination?: boolean;
  pageSize?: number;
  /** Sticky header while scrolling the table body. */
  stickyHeader?: boolean;
  /** Loading state renders skeleton rows. */
  isLoading?: boolean;
  /** Rendered when there is no data. */
  emptyState?: React.ReactNode;
  /** Optional callback when a row is clicked (excludes interactive cells). */
  onRowClick?: (row: TData) => void;
  /** Extra toolbar content rendered on the right. */
  toolbarActions?: React.ReactNode;
  className?: string;
}

/** Re-exports so consumers can keep a single import surface. */
export type { ColumnDef, Row, Table };

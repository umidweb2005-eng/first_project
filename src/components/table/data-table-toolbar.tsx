"use client";

import * as React from "react";
import type { Table } from "@tanstack/react-table";
import { X } from "lucide-react";

import type { FacetedFilter } from "@/types/table";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/navigation/search-input";
import { DataTableFacetedFilter } from "./data-table-faceted-filter";
import { DataTableViewOptions } from "./data-table-view-options";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  enableSearch?: boolean;
  searchPlaceholder?: string;
  searchColumnId?: string;
  facetedFilters?: FacetedFilter[];
  enableColumnVisibility?: boolean;
  toolbarActions?: React.ReactNode;
}

/**
 * DataTable toolbar: global/column search, faceted filters, a "reset" action
 * when filters are active, custom actions, and the column visibility menu.
 */
export function DataTableToolbar<TData>({
  table,
  enableSearch = true,
  searchPlaceholder = "Search…",
  searchColumnId,
  facetedFilters = [],
  enableColumnVisibility = true,
  toolbarActions,
}: DataTableToolbarProps<TData>) {
  const isFiltered =
    table.getState().columnFilters.length > 0 ||
    Boolean(table.getState().globalFilter);

  const searchValue = searchColumnId
    ? ((table.getColumn(searchColumnId)?.getFilterValue() as string) ?? "")
    : ((table.getState().globalFilter as string) ?? "");

  const setSearch = (value: string) => {
    if (searchColumnId) {
      table.getColumn(searchColumnId)?.setFilterValue(value);
    } else {
      table.setGlobalFilter(value);
    }
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-wrap items-center gap-2">
        {enableSearch ? (
          <SearchInput
            value={searchValue}
            onChange={setSearch}
            placeholder={searchPlaceholder}
            className="h-8 w-full sm:w-64"
          />
        ) : null}

        {facetedFilters.map((filter) => {
          const column = table.getColumn(filter.columnId);
          if (!column) return null;
          return (
            <DataTableFacetedFilter
              key={filter.columnId}
              column={column}
              title={filter.title}
              options={filter.options}
            />
          );
        })}

        {isFiltered ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              table.resetColumnFilters();
              table.setGlobalFilter("");
            }}
            rightIcon={<X />}
          >
            Reset
          </Button>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        {toolbarActions}
        {enableColumnVisibility ? <DataTableViewOptions table={table} /> : null}
      </div>
    </div>
  );
}

# Table Standard

`DataTable` (in `src/components/table/data-table.tsx`) is **the** standard table
for the entire ERP. Every list/grid of records must use it so behavior, styling,
and accessibility stay consistent. It is built on **TanStack Table v8**.

## Built-in capabilities

- **Sorting** — via `DataTableColumnHeader` (click to sort asc/desc; menu).
- **Filtering** — global search + faceted (multi-select) column filters.
- **Pagination** — page controls + page-size selector + result summary.
- **Column visibility** — "View" menu to show/hide columns.
- **Bulk selection** — checkboxes + a floating bulk-action bar.
- **Row actions** — per-row "…" menu.
- **Sticky header** — header stays visible while scrolling the body.
- **Responsive** — horizontal scroll on narrow viewports.
- **Keyboard accessible** — native table semantics + focusable controls.
- **Loading & empty states** — skeleton rows and an `EmptyState` fallback.
- **Row click** — optional `onRowClick` (interactive cells stop propagation).

## Minimal usage

```tsx
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/table/data-table";
import { DataTableColumnHeader } from "@/components/table/data-table-column-header";

type Row = { id: string; name: string; email: string };

const columns: ColumnDef<Row>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Name" />,
    meta: { label: "Name" },
  },
  { accessorKey: "email", header: "Email", meta: { label: "Email" } },
];

<DataTable columns={columns} data={rows} searchPlaceholder="Search…" />;
```

## Full-featured usage

```tsx
<DataTable
  columns={columns}
  data={rows}
  enableRowSelection
  facetedFilters={[
    { columnId: "status", title: "Status", options: statusOptions },
  ]}
  bulkActions={[
    { id: "delete", label: "Delete", icon: Trash2, destructive: true,
      onSelect: (rows) => {/* handle */} },
  ]}
  rowActions={[
    { id: "edit", label: "Edit", icon: Pencil, onSelect: (row) => {/* … */} },
    { id: "delete", label: "Delete", icon: Trash2, destructive: true,
      separatorBefore: true, onSelect: (row) => {/* … */} },
  ]}
  toolbarActions={<Button>Export</Button>}
/>
```

## Props (summary)

| Prop                    | Description                                   |
| ----------------------- | --------------------------------------------- |
| `columns`, `data`       | TanStack column defs + row data (required)    |
| `enableSearch`          | Show global search input (default `true`)     |
| `searchColumnId`        | Target a single column instead of global      |
| `facetedFilters`        | Multi-select filters (`columnId`, `options`)  |
| `enableRowSelection`    | Selection checkboxes + bulk bar               |
| `bulkActions`           | Actions on selected rows                      |
| `rowActions`            | Per-row action menu                           |
| `enableColumnVisibility`| Column show/hide menu (default `true`)        |
| `enablePagination`      | Pagination controls (default `true`)          |
| `pageSize`              | Initial page size (default `20`)              |
| `stickyHeader`          | Sticky header (default `true`)                |
| `isLoading`             | Render skeleton rows                          |
| `emptyState`            | Custom empty content                          |
| `onRowClick`            | Row click handler                             |
| `toolbarActions`        | Extra toolbar content (right side)            |

Full types: `src/types/table.ts`.

## Column conventions

- Always set `meta.label` — used by the column-visibility menu and a11y.
- For faceted filters, add a `filterFn` that checks array inclusion:
  ```ts
  filterFn: (row, id, value: string[]) => value.includes(row.getValue(id))
  ```
- Right-align numeric columns and use `tabular-nums`. You can flag intent with
  `meta: { numeric: true, align: "right" }` (augmented in
  `src/types/tanstack-table.d.ts`).
- Render statuses with `Badge`, currency/dates via `@/lib/formatters`.

## Server-side data (future)

The component is currently client-side (filtering/sorting/pagination in memory).
When the backend is ready, server pagination/sorting can be layered on by lifting
those states and feeding `data` from a query — **without changing the public
props shape**. Use the `queryKeys` factory for cache keys.

## Accessibility

- Native `<table>` semantics via the `ui/table` primitives.
- Sort controls are real buttons inside a menu; selection uses labeled
  checkboxes; row-action triggers have `aria-label`.
- Sticky header uses a translucent, blurred background for legibility.

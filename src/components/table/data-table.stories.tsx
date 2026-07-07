import type { Meta, StoryObj } from "@storybook/react";
import type { ColumnDef } from "@tanstack/react-table";
import { fn } from "@storybook/test";
import { Pencil, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { DataTable } from "./data-table";
import { DataTableColumnHeader } from "./data-table-column-header";

const description = `
**Purpose** — The single, standard enterprise table for the whole app. Built on
TanStack Table.

**Features** — Sorting, global + faceted filtering, pagination, sticky header,
bulk selection, row actions, column visibility, responsive horizontal scroll,
and keyboard accessibility. Loading (skeleton) and empty states included.

**Usage**
\`\`\`tsx
<DataTable columns={columns} data={rows} enableRowSelection rowActions={…} />
\`\`\`
Column labels for the visibility menu come from \`meta.label\`.

**Accessibility** — Native table semantics; sortable headers are real buttons in
a menu; selection uses labeled checkboxes; row-action triggers have
\`aria-label\`.

**Best practices** — Define columns with \`meta.label\`; right-align numeric
columns; keep row actions to the few most common operations.

**Common mistakes** — Rendering raw tables elsewhere instead of reusing this;
forgetting \`filterFn\` for faceted columns.
`;

type Row = {
  id: string;
  sku: string;
  name: string;
  zone: "receiving" | "storage" | "picking" | "shipping";
  status: "active" | "low" | "out";
  qty: number;
};

const data: Row[] = Array.from({ length: 57 }).map((_, i) => ({
  id: `r-${i + 1}`,
  sku: `SKU-${1000 + i}`,
  name: `Item ${i + 1}`,
  zone: (["receiving", "storage", "picking", "shipping"] as const)[i % 4]!,
  status: (["active", "low", "out"] as const)[i % 3]!,
  qty: (i * 37) % 500,
}));

const statusVariant: Record<Row["status"], "success" | "warning" | "danger"> = {
  active: "success",
  low: "warning",
  out: "danger",
};

const columns: ColumnDef<Row>[] = [
  {
    accessorKey: "sku",
    header: ({ column }) => <DataTableColumnHeader column={column} title="SKU" />,
    meta: { label: "SKU" },
    cell: ({ row }) => <span className="font-mono text-xs">{row.original.sku}</span>,
  },
  {
    accessorKey: "name",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Name" />,
    meta: { label: "Name" },
  },
  {
    accessorKey: "zone",
    header: "Zone",
    meta: { label: "Zone" },
    cell: ({ row }) => <span className="capitalize">{row.original.zone}</span>,
    filterFn: (row, id, value: string[]) => value.includes(row.getValue(id)),
  },
  {
    accessorKey: "status",
    header: "Status",
    meta: { label: "Status" },
    cell: ({ row }) => (
      <Badge variant={statusVariant[row.original.status]} dot>
        <span className="capitalize">{row.original.status}</span>
      </Badge>
    ),
    filterFn: (row, id, value: string[]) => value.includes(row.getValue(id)),
  },
  {
    accessorKey: "qty",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Qty" />,
    meta: { label: "Qty", numeric: true, align: "right" },
    cell: ({ row }) => (
      <span className="block text-right tabular-nums">{row.original.qty}</span>
    ),
  },
];

const facetedFilters = [
  {
    columnId: "zone",
    title: "Zone",
    options: [
      { label: "Receiving", value: "receiving" },
      { label: "Storage", value: "storage" },
      { label: "Picking", value: "picking" },
      { label: "Shipping", value: "shipping" },
    ],
  },
  {
    columnId: "status",
    title: "Status",
    options: [
      { label: "Active", value: "active" },
      { label: "Low", value: "low" },
      { label: "Out", value: "out" },
    ],
  },
];

const meta = {
  title: "Table/DataTable",
  component: DataTable,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    layout: "fullscreen",
  },
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="p-6">
      <DataTable columns={columns} data={data} searchPlaceholder="Search items…" />
    </div>
  ),
};

export const FullFeatured: Story = {
  render: () => (
    <div className="p-6">
      <DataTable
        columns={columns}
        data={data}
        searchPlaceholder="Search items…"
        enableRowSelection
        facetedFilters={facetedFilters}
        bulkActions={[
          { id: "delete", label: "Delete", icon: Trash2, destructive: true, onSelect: fn() },
        ]}
        rowActions={[
          { id: "edit", label: "Edit", icon: Pencil, onSelect: fn() },
          {
            id: "delete",
            label: "Delete",
            icon: Trash2,
            destructive: true,
            separatorBefore: true,
            onSelect: fn(),
          },
        ]}
      />
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div className="p-6">
      <DataTable columns={columns} data={[]} isLoading />
    </div>
  ),
};

export const Empty: Story = {
  render: () => (
    <div className="p-6">
      <DataTable columns={columns} data={[]} />
    </div>
  ),
};

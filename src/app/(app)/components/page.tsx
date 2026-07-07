"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash2 } from "lucide-react";

import { ContentContainer } from "@/components/layout/content-container";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/table/data-table";
import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { useConfirm } from "@/providers/dialog-provider";
import { useToast } from "@/hooks/use-toast";

// ---- Demo data (static; no backend) ---------------------------------------
type DemoRow = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  status: "active" | "invited" | "disabled";
};

const demoData: DemoRow[] = Array.from({ length: 43 }).map((_, i) => ({
  id: `u-${i + 1}`,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: (["admin", "editor", "viewer"] as const)[i % 3]!,
  status: (["active", "invited", "disabled"] as const)[i % 3]!,
}));

const statusVariant: Record<DemoRow["status"], "success" | "warning" | "secondary"> =
  {
    active: "success",
    invited: "warning",
    disabled: "secondary",
  };

export default function ComponentsPage() {
  const confirm = useConfirm();
  const { toast } = useToast();

  const columns = React.useMemo<ColumnDef<DemoRow>[]>(
    () => [
      {
        accessorKey: "name",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Name" />
        ),
        meta: { label: "Name" },
      },
      {
        accessorKey: "email",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Email" />
        ),
        meta: { label: "Email" },
        cell: ({ row }) => (
          <span className="text-muted-foreground">{row.original.email}</span>
        ),
      },
      {
        accessorKey: "role",
        header: "Role",
        meta: { label: "Role" },
        cell: ({ row }) => <span className="capitalize">{row.original.role}</span>,
        filterFn: (row, id, value: string[]) =>
          value.includes(row.getValue(id)),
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
        filterFn: (row, id, value: string[]) =>
          value.includes(row.getValue(id)),
      },
    ],
    []
  );

  return (
    <ContentContainer>
      <PageHeader
        title="Component Showcase"
        description="A living reference for the ERP design system. Demonstrates the standard DataTable, form controls, and primitives."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Components" }]}
      />

      <Tabs defaultValue="table" className="mt-6">
        <TabsList>
          <TabsTrigger value="table">Data Table</TabsTrigger>
          <TabsTrigger value="controls">Controls</TabsTrigger>
        </TabsList>

        <TabsContent value="table">
          <Card>
            <CardHeader>
              <CardTitle>Standard Data Table</CardTitle>
              <CardDescription>
                Sorting, search, faceted filters, column visibility, bulk
                selection, row actions, pagination — all built in.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={columns}
                data={demoData}
                searchPlaceholder="Search users…"
                enableRowSelection
                facetedFilters={[
                  {
                    columnId: "role",
                    title: "Role",
                    options: [
                      { label: "Admin", value: "admin" },
                      { label: "Editor", value: "editor" },
                      { label: "Viewer", value: "viewer" },
                    ],
                  },
                  {
                    columnId: "status",
                    title: "Status",
                    options: [
                      { label: "Active", value: "active" },
                      { label: "Invited", value: "invited" },
                      { label: "Disabled", value: "disabled" },
                    ],
                  },
                ]}
                bulkActions={[
                  {
                    id: "delete",
                    label: "Delete",
                    icon: Trash2,
                    destructive: true,
                    onSelect: (rows) =>
                      toast.success(`Deleted ${rows.length} row(s) (demo)`),
                  },
                ]}
                rowActions={[
                  {
                    id: "edit",
                    label: "Edit",
                    icon: Pencil,
                    onSelect: (row) => toast.message(`Edit ${row.name} (demo)`),
                  },
                  {
                    id: "delete",
                    label: "Delete",
                    icon: Trash2,
                    destructive: true,
                    separatorBefore: true,
                    onSelect: async (row) => {
                      const ok = await confirm({
                        title: `Delete ${row.name}?`,
                        description: "This is a demo — nothing is really deleted.",
                        confirmLabel: "Delete",
                        variant: "destructive",
                      });
                      if (ok) toast.success(`Deleted ${row.name} (demo)`);
                    },
                  },
                ]}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="controls">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="success">Success</Button>
                <Button loading>Loading</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Badges</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="danger">Danger</Badge>
                <Badge variant="info">Info</Badge>
                <Badge variant="outline">Outline</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Inputs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="demo-email" required>
                    Email
                  </Label>
                  <Input id="demo-email" placeholder="you@example.com" />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <Label htmlFor="demo-switch">Enable notifications</Label>
                  <Switch id="demo-switch" defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Toasts</CardTitle>
                <CardDescription>Click to fire example toasts.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => toast.success("Saved")}>
                  Success
                </Button>
                <Button
                  variant="outline"
                  onClick={() => toast.error("Something failed")}
                >
                  Error
                </Button>
                <Button
                  variant="outline"
                  onClick={() => toast.info("Heads up")}
                >
                  Info
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </ContentContainer>
  );
}

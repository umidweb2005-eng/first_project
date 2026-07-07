# How to Create a New CRUD Page

A pattern guide for assembling a list + create/edit page **from the foundation**.

> **Backend-agnostic:** the backend is not built yet. This guide shows the UI
> composition and marks exactly where data hooks will plug in later. Do **not**
> add real API calls, mock business data, or a specific business module as part
> of the foundation — this document is the blueprint feature teams follow.

## Building blocks

| Need                | Use                                                        |
| ------------------- | ---------------------------------------------------------- |
| Page shell          | `DashboardLayout` / `AppShell` + `PageHeader` + `ContentContainer` |
| List                | `DataTable` (sorting, filtering, pagination, selection…)   |
| Row/bulk actions    | `DataTable` `rowActions` / `bulkActions`                   |
| Create / edit       | `Dialog`/`Modal` or a dedicated route + `Form` fields      |
| Delete confirm      | `useConfirm()` (Dialog provider)                           |
| Feedback            | `toast` for results; `EmptyState`/`ErrorState` for states  |
| Server state (later)| **TanStack Query** + `services/query-keys.ts` + `apiFetch` |

## 1. Route

Create a route under the authenticated group, e.g.
`src/app/(app)/<feature>/page.tsx`. Add the entry to
`src/config/navigation.tsx` so it appears in the sidebar.

## 2. Page scaffold

```tsx
"use client";

import { PageHeader } from "@/components/layout/page-header";
import { ContentContainer } from "@/components/layout/content-container";
import { Button } from "@/components/ui/button";

export default function ThingsPage() {
  return (
    <ContentContainer>
      <PageHeader
        title="Things"
        description="Manage things."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Things" }]}
        actions={<Button>New thing</Button>}
      />
      {/* <ThingsTable /> */}
    </ContentContainer>
  );
}
```

## 3. Columns + table

Define typed columns (with `meta.label`, sortable headers, `filterFn` for
faceted columns) and render `DataTable`. See `TABLE_STANDARD.md` and the
`Table/DataTable` story for a complete example.

```tsx
const columns: ColumnDef<Thing>[] = [/* … */];

<DataTable
  columns={columns}
  data={data}            // ← from a query hook later; static/prop for now
  isLoading={isLoading}  // ← query loading state later
  enableRowSelection
  facetedFilters={filters}
  rowActions={[{ id: "edit", label: "Edit", onSelect: openEdit }, /* … */]}
/>
```

## 4. Create / edit form

Use the RHF + Zod form system (`FORM_STANDARD.md`). Put it in a `Modal` for
quick edits, or a dedicated route for large forms.

```tsx
const schema = z.object({ name: requiredString("Name") });
const form = useForm({ resolver: zodResolver(schema), defaultValues: { name: "" } });

<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
    <TextField control={form.control} name="name" label="Name" required />
    <Button type="submit" loading={form.formState.isSubmitting}>Save</Button>
  </form>
</Form>
```

## 5. Delete confirmation

```tsx
const confirm = useConfirm();
async function onDelete(row: Thing) {
  const ok = await confirm({
    title: `Delete ${row.name}?`,
    description: "This cannot be undone.",
    variant: "destructive",
    confirmLabel: "Delete",
  });
  if (ok) {
    /* call the delete mutation (later) */
    toast.success("Deleted");
  }
}
```

## 6. Where the backend plugs in (later)

When the API exists, add a colocated data layer — **do not** do this as part of
the foundation:

```tsx
// services/things/use-things.ts (FUTURE)
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/services/query-keys";
import { apiFetch } from "@/services/http";

export function useThings(params) {
  return useQuery({
    queryKey: queryKeys.example.list(params),
    queryFn: () => apiFetch<Paginated<Thing>>("/things", { params }),
  });
}
```

Then feed `data`/`isLoading` from the hook into `DataTable`, and wire mutations
(create/update/delete) with `useMutation` + query invalidation.

## Accessibility & responsive

- `PageHeader` stacks on mobile; `DataTable` scrolls horizontally on small
  screens and its toolbar wraps.
- Forms use the accessible field wrappers (labels, `aria-invalid`, errors).
- Confirm destructive actions; announce results via `toast`.

## Checklist

- [ ] Route added under `(app)/` + sidebar entry
- [ ] `PageHeader` + `ContentContainer`
- [ ] `DataTable` for the list (typed columns, `meta.label`)
- [ ] Create/edit via `Form` + Zod
- [ ] Destructive actions use `useConfirm`
- [ ] Loading/empty/error states handled
- [ ] Data hooks isolated in a feature `services/` module (when backend lands)
- [ ] No backend/mock logic committed to the foundation

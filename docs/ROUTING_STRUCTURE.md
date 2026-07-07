# Routing Structure

Routing uses the **Next.js App Router** (`src/app`). Route groups (folders in
parentheses) organize routes by layout **without** adding URL segments.

## Route map (foundation)

| Path             | File                                   | Layout          | Purpose                         |
| ---------------- | -------------------------------------- | --------------- | ------------------------------- |
| `/`              | `app/page.tsx`                         | root only       | Landing / entry point           |
| `/dashboard`     | `app/(app)/dashboard/page.tsx`         | AppShell        | Demo dashboard (cards + chart)  |
| `/components`    | `app/(app)/components/page.tsx`        | AppShell        | Component showcase (DataTable…) |
| `/settings`      | `app/(app)/settings/page.tsx`          | AppShell+Settings | Demo settings form            |
| `/login`         | `app/(auth)/login/page.tsx`            | AuthLayout      | Demo sign-in form               |

> `/dashboard`, `/components`, and `/settings` are **foundation demos**, not
> business pages. They exist to exercise the shell, table, and form systems.

## Route groups

- **`(app)`** — authenticated application shell. `app/(app)/layout.tsx` wraps all
  children in `AppShell` (sidebar + navbar). Add feature routes here.
- **`(auth)`** — unauthenticated pages using the centered `AuthLayout` (applied
  per-page in this foundation; add an `(auth)/layout.tsx` if you want it shared).

## Root layout & boundaries

| File                   | Role                                                        |
| ---------------------- | ----------------------------------------------------------- |
| `app/layout.tsx`       | Fonts (`next/font`), `<html>`/`<body>`, mounts `AppProviders`, global CSS, metadata. |
| `app/loading.tsx`      | Route-level loading fallback (`LoadingOverlay`).            |
| `app/error.tsx`        | Client error boundary (`ErrorState` with retry).           |
| `app/not-found.tsx`    | 404 page.                                                   |

## Conventions

- **Nesting layouts.** Put shared chrome in a `layout.tsx` at the appropriate
  group/segment; keep pages focused on content.
- **Segment folders.** Use kebab-case route segments; dynamic segments as
  `[id]`, catch-alls as `[...slug]`.
- **Server vs client.** Pages are Server Components unless they need interactivity
  (the demo pages are client components because of charts/forms/menus).
- **Metadata.** Export `metadata` (or `generateMetadata`) per page/segment; the
  root sets a title template `"%s · <App>"`.
- **Breadcrumbs.** Provide them via `PageHeader`'s `breadcrumbs` prop (or build a
  path-derived helper later).

## Adding a feature module (future)

1. Create `app/(app)/<feature>/page.tsx` (+ nested routes as needed).
2. Add the entry to `src/config/navigation.tsx` so it appears in the sidebar.
3. Use `PageHeader` + `ContentContainer` (or `DashboardLayout`) for consistency.
4. Use `DataTable` for lists and the `Form` system for create/edit.
5. Wire data with TanStack Query + `queryKeys` **once the backend is available**.

## What is intentionally absent

- No business modules (Products, Inventory, Sales, Customers, …).
- No authentication/session routing or middleware.
- No API route handlers — the backend is developed separately.

# Frontend Architecture

This describes how the frontend foundation is organized and the conventions every
future module must follow. **No backend is integrated** — this is the UI
architecture only.

## Directory structure

```
frontend/
├─ docs/                      # This documentation
└─ src/
   ├─ app/                    # Next.js App Router (routes, layouts, boundaries)
   │  ├─ (app)/               # Authenticated shell route group
   │  │  ├─ dashboard/
   │  │  ├─ components/       # Component showcase (demo)
   │  │  └─ settings/
   │  ├─ (auth)/              # Auth route group (centered layout)
   │  ├─ layout.tsx           # Root layout (fonts + providers)
   │  ├─ page.tsx             # Landing
   │  ├─ error.tsx / loading.tsx / not-found.tsx
   ├─ components/
   │  ├─ ui/                  # Primitive components (shadcn/Radix based)
   │  ├─ layout/              # Sidebar, navbar, shells, page header
   │  ├─ table/               # The standard DataTable system
   │  ├─ forms/               # RHF + Zod form primitives & fields
   │  ├─ feedback/            # Spinner, skeleton, empty/error states
   │  └─ navigation/          # Breadcrumb, pagination, search input
   ├─ hooks/                  # Reusable hooks (no backend dependency)
   ├─ lib/                    # cn, formatters, validators, constants, utils
   ├─ providers/              # Theme, Query, Toast, Dialog + AppProviders
   ├─ services/               # HTTP scaffold + query-key factory (NOT wired)
   ├─ config/                 # Design tokens + app/nav config
   ├─ styles/                 # globals.css (CSS variables + base)
   └─ types/                  # Shared TS types + module augmentation
```

## Layer responsibilities

- **config/** — design tokens (colors, spacing, typography, radius, shadows,
  animations, breakpoints), `siteConfig`, and placeholder navigation. Source of
  truth; no logic.
- **styles/** — CSS-variable themes and base element styling.
- **lib/** — pure, framework-agnostic helpers. `cn` is the canonical class
  merger. Formatters/validators/utilities live here.
- **types/** — shared types and the TanStack `ColumnMeta` augmentation.
- **hooks/** — reusable client hooks (media queries, disclosure, debounce,
  local storage, sidebar state, controllable state, etc.). None call a backend.
- **providers/** — client context providers, composed by `AppProviders` and
  mounted once in the root layout.
- **components/** — presentation. Grouped by role (`ui`, `layout`, `table`,
  `forms`, `feedback`, `navigation`).
- **services/** — **scaffold only.** A typed `apiFetch` wrapper and a query-key
  factory establish the future convention. They do not call any real endpoint;
  `apiFetch` throws if used before an API base URL exists.

## Provider composition

`AppProviders` (in `src/providers/index.tsx`) wraps the app in this order:

```
ThemeProvider → QueryProvider → DialogProvider → { children } + ToastProvider
```

- **ThemeProvider** — `next-themes`, class-based dark mode, system support.
- **QueryProvider** — TanStack Query client with sensible defaults (config only).
- **DialogProvider** — imperative `useConfirm()` service.
- **ToastProvider** — Sonner toaster, themed.

Additionally, `AppShell` mounts a `TooltipProvider` and `SidebarProvider` around
authenticated content.

## Import conventions

- Absolute imports via the `@/*` alias (`@/components/ui/button`).
- Prefer barrel imports where provided (`@/components/ui`, `@/hooks`,
  `@/lib`, `@/config`, `@/components/table`).
- `cn` is imported from `@/lib/cn`.

## Rendering model

- Server Components by default. Add `"use client"` only when a component uses
  state, effects, browser APIs, or event handlers.
- Providers, interactive components, and hooks are client components.
- Route-level `layout.tsx` files compose shells; pages own their content.

## State management

- **UI/local state** — React state + hooks.
- **Server cache state** — TanStack Query (once the backend exists). Use the
  `queryKeys` factory in `services/query-keys.ts`.
- **Theme / sidebar / disclosure** — dedicated providers/hooks.
- No global state library is required for the foundation; add one only if a real
  need emerges.

## Extending the foundation

1. New primitive → `components/ui/` + export from `ui/index.ts` + document in
   `COMPONENT_GUIDELINES.md`.
2. New route → add under the appropriate route group in `app/`.
3. New feature data hooks → colocate a `services/<feature>` module using
   `apiFetch` + `queryKeys` **when the backend is ready**.
4. New tokens → `config/*` **and** the CSS variables.

## Constraints (current phase)

- ❌ No backend API calls.
- ❌ No business pages (Products, Inventory, Sales, Customers, …).
- ❌ No mock business logic or invented ERP workflows.
- ✅ Reusable, documented, production-quality UI only.

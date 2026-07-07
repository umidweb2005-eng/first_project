# Warehouse ERP — Frontend Foundation

The permanent **frontend foundation and design system** for the Warehouse ERP
platform. This repository contains only reusable UI infrastructure — **no
business pages, no backend integration, and no API calls**. All future modules
(inventory, receiving, picking, shipping, reporting, …) will be built on top of
this foundation.

## Tech stack

| Concern           | Technology                              |
| ----------------- | --------------------------------------- |
| Framework         | Next.js (App Router)                    |
| Language          | TypeScript (strict)                     |
| Styling           | Tailwind CSS + CSS-variable theming     |
| Components         | shadcn/ui (Radix primitives)           |
| Icons             | lucide-react                            |
| Tables            | TanStack Table v8                       |
| Data fetching     | TanStack Query (configuration only)     |
| Forms             | React Hook Form + Zod                   |
| Motion            | Framer Motion                           |
| Charts            | Recharts                                |

## Getting started

> **Note:** dependencies are not vendored. Install them in an environment with
> npm registry access.

```bash
npm install
npm run dev        # start the dev server (http://localhost:3000)
npm run build      # production build
npm run type-check # tsc --noEmit
npm run lint       # next lint
```

## Project structure

```
src/
├─ app/                 # Next.js App Router (routes, layouts, boundaries)
│  ├─ (app)/            # Authenticated shell route group (demo pages)
│  ├─ (auth)/           # Auth route group (centered layout)
│  ├─ layout.tsx        # Root layout (fonts + providers)
│  ├─ page.tsx          # Landing
│  └─ error.tsx / loading.tsx / not-found.tsx
├─ components/
│  ├─ ui/               # Primitive components (shadcn/Radix based)
│  ├─ layout/           # App shell, sidebar, navbar, page layouts
│  ├─ table/            # The standard enterprise DataTable
│  ├─ forms/            # React Hook Form + Zod form system
│  ├─ feedback/         # Spinner, skeleton, empty/error states
│  └─ navigation/       # Breadcrumb, pagination, search input
├─ providers/           # Theme, Query, Toast, Dialog + AppProviders
├─ hooks/               # Reusable client hooks (no backend dependency)
├─ lib/                 # cn, formatters, validators, constants, utils
├─ config/              # Design tokens + app/nav config
├─ types/               # Shared TS types + module augmentation
├─ services/            # HTTP scaffold + query-key factory (NOT wired)
└─ styles/              # globals.css (CSS variables + base)

docs/                   # Design system & architecture documentation
```

## What's included

- **Design system** — token-driven colors, typography, spacing, radius,
  shadows, and motion. Light / Dark / System themes via CSS variables.
- **30+ reusable UI components** — Button, Input, Textarea, Select, Combobox,
  Checkbox, Switch, Radio, Calendar, Date Picker, Modal, Dialog, Drawer, Card,
  Badge, Avatar, Tooltip, Dropdown/Context menus, Tabs, Accordion, Alert, Toast,
  Breadcrumb, Pagination, Search Input, Filter Panel, Confirmation Dialog,
  Loading Spinner, Skeleton, Empty State, Error State.
- **Enterprise DataTable** — sorting, filtering, pagination, sticky header, bulk
  selection, row actions, column visibility, responsive layout, keyboard a11y.
- **Layout system** — AppShell, Sidebar (collapsible + nested), Navbar,
  DashboardLayout, SettingsLayout, AuthLayout, PageHeader, ContentContainer.
- **Providers** — Theme, Query, Toast, Dialog (imperative `useConfirm`).
- **Forms** — RHF + Zod with connected field components.

## Documentation

See [`docs/`](./docs):

- [DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md)
- [FRONTEND_ARCHITECTURE.md](./docs/FRONTEND_ARCHITECTURE.md)
- [COMPONENT_GUIDELINES.md](./docs/COMPONENT_GUIDELINES.md)
- [COLOR_SYSTEM.md](./docs/COLOR_SYSTEM.md)
- [TYPOGRAPHY.md](./docs/TYPOGRAPHY.md)
- [TABLE_STANDARD.md](./docs/TABLE_STANDARD.md)
- [FORM_STANDARD.md](./docs/FORM_STANDARD.md)
- [LAYOUT_STANDARD.md](./docs/LAYOUT_STANDARD.md)
- [ROUTING_STRUCTURE.md](./docs/ROUTING_STRUCTURE.md)

## Conventions & constraints

- **Foundation only.** No business modules, no mock ERP logic, no backend calls.
- Absolute imports via the `@/*` alias.
- Semantic Tailwind classes only — never hardcode hex colors in components.
- Reuse components and extend via `className` (merged with `cn`); add variants
  instead of forking.
- The `services/` layer is scaffolding: a typed `apiFetch` wrapper and a
  query-key factory that are **not** wired to any endpoint yet.

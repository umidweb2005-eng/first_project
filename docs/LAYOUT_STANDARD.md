# Layout Standard

Layout components live in `src/components/layout/` and define the app's spatial
structure. They compose into three top-level layouts: **App (dashboard)**,
**Settings**, and **Auth**.

## Spacing & breakpoints

- Base spacing unit is **4px** (Tailwind default). Tokens in
  `src/config/spacing.ts`.
- Named layout dimensions (also in `spacing.ts`):

  | Token                   | Value  | Meaning                        |
  | ----------------------- | ------ | ------------------------------ |
  | `sidebarWidth`          | 256px  | Expanded sidebar               |
  | `sidebarWidthCollapsed` | 64px   | Icon-only sidebar              |
  | `navbarHeight`          | 56px   | Top navbar                     |
  | `contentMaxWidth`       | 1280px | Max readable content width     |
  | `contentGutter`         | 24px   | Page horizontal gutter         |

- Breakpoints mirror Tailwind (`sm` 640 … `2xl` 1536) in
  `src/config/breakpoints.ts`. Below `lg` (1024px) the sidebar becomes an
  off-canvas drawer (`MOBILE_BREAKPOINT`).

## App shell

`AppShell` is the canonical authenticated layout:

```
┌───────────┬─────────────────────────────────────┐
│           │  Navbar (search, company, theme, …)  │
│  Sidebar  ├─────────────────────────────────────┤
│  (rail)   │  main → page content                 │
│           │                                      │
└───────────┴─────────────────────────────────────┘
```

- Provides `TooltipProvider` + `SidebarProvider`.
- Desktop: fixed sidebar rail; content is offset by the sidebar width and
  animates when collapsing.
- Mobile: sidebar renders inside a left `Drawer`, toggled from the navbar.

```tsx
// src/app/(app)/layout.tsx
import { AppShell } from "@/components/layout/app-shell";
export default function Layout({ children }) {
  return <AppShell>{children}</AppShell>;
}
```

`DashboardLayout` = `AppShell` + a `ContentContainer` for the common case.

## Sidebar

`src/components/layout/sidebar.tsx` + `sidebar-nav.tsx`.

- **Collapsible** to an icon rail (state persisted in `localStorage`).
- **Nested menus** — items with `children` render as collapsible groups; when
  collapsed, children appear in a hover flyout.
- **Icons**, optional **badges**, and **active-route highlighting** (via
  `usePathname`, prefix match).
- **Responsive** — off-canvas drawer under `lg`.

Navigation is data-driven from `src/config/navigation.tsx` (`primaryNav`
sections + `secondaryNav`). These are **placeholders** — replace with real
modules as they are built. Types in `src/types/navigation.ts`.

## Navbar

`src/components/layout/navbar.tsx` includes:

- Mobile menu button (opens the sidebar drawer).
- **Company selector** (placeholder tenant switcher).
- **Global search** input.
- **Theme switch** (Light/Dark/System).
- **Notifications** menu (placeholder).
- **Profile menu** (avatar → placeholder actions).

## Page header

`PageHeader` standardizes the top of every page: optional breadcrumbs, a title,
a description, and right-aligned actions.

```tsx
<PageHeader
  title="Dashboard"
  description="Overview of activity."
  breadcrumbs={[{ label: "Home", href: "/" }, { label: "Dashboard" }]}
  actions={<Button>New</Button>}
/>
```

## Content container

`ContentContainer` centers content, applies gutters, and constrains readable
width (`sm` | `md` | `lg` | `full`). Use `flush` to remove padding.

## Settings & Auth layouts

- **`SettingsLayout`** — two-column layout with a sticky vertical sub-nav and
  content; stacks on mobile. Used by `/settings`.
- **`AuthLayout`** — centered, distraction-free layout with a branded panel on
  large screens. Used by `/login`. Purely presentational (no auth logic).

## Responsive guidelines

- Design mobile-first; enhance at `md`/`lg`.
- Use `useIsMobile` / `useBreakpoint` for JS-driven responsive behavior — they
  read the same breakpoints as CSS.
- Keep primary actions reachable without horizontal scrolling on mobile.

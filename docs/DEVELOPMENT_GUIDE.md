# Development Guide

Everything you need to run and work on the Warehouse ERP frontend foundation.

## Prerequisites

- **Node.js 20+** (see CI). Use `nvm use` if you have an `.nvmrc`.
- **npm** (the repo uses npm scripts; a lockfile is generated on first install).

## Setup

```bash
npm install        # installs deps and sets up Husky git hooks (prepare script)
npm run dev        # http://localhost:3000
```

## Everyday commands

| Command                 | What it does                                  |
| ----------------------- | --------------------------------------------- |
| `npm run dev`           | Start the Next.js dev server                  |
| `npm run build`         | Production build                              |
| `npm run start`         | Serve the production build                    |
| `npm run lint`          | ESLint (Next + Storybook rules)               |
| `npm run lint:fix`      | ESLint with autofix                           |
| `npm run type-check`    | `tsc --noEmit`                                |
| `npm run format`        | Prettier write                                |
| `npm run test`          | Unit tests (Vitest)                           |
| `npm run test:e2e`      | Playwright e2e                                |
| `npm run storybook`     | Storybook dev server (:6006)                  |
| `npm run build-storybook` | Static Storybook build                      |

## Project structure

```
src/
├─ app/            # Next.js App Router (routes, layouts, boundaries)
├─ components/     # ui · layout · table · forms · feedback · navigation
├─ providers/      # Theme, Query, Toast, Dialog
├─ hooks/          # reusable, backend-agnostic hooks
├─ lib/            # cn, formatters, validators, constants, utils
├─ config/         # design tokens + app/nav config
├─ services/       # HTTP scaffold + query-key factory (NOT wired)
├─ types/          # shared types + module augmentation
├─ stories/        # Storybook intro + design-token stories
└─ styles/         # globals.css (CSS variables + base)
docs/              # this documentation
e2e/               # Playwright specs
.storybook/        # Storybook config
```

## Conventions

- **Imports**: absolute via the `@/*` alias; prefer barrels (`@/components/ui`,
  `@/hooks`, `@/lib`, `@/config`).
- **Styling**: Tailwind + semantic tokens only. Merge classes with `cn`.
- **Server vs client**: Server Components by default; add `"use client"` only
  when you need state/effects/browser APIs/handlers.
- **State**: local React state for UI; TanStack Query for server cache (once a
  backend exists) via the `queryKeys` factory.

## Guardrails (this phase)

- ❌ No business modules (Products, Inventory, Sales, Customers, Dashboard,
  Reports).
- ❌ No backend calls / API integrations / mock business logic.
- ✅ Reusable, documented, accessible, tested UI only.

## Quality gates (must pass before commit/PR)

1. `npm run lint`
2. `npm run type-check`
3. `npm run test`
4. `npm run build`

Husky runs `lint-staged` on commit and `commitlint` on the message. See
`CONTRIBUTING.md`.

## Troubleshooting

- **Radix component errors in tests** → ensure `vitest.setup.ts` polyfills are
  loaded (they are, via `setupFiles`).
- **Tailwind class not applied** → check it isn't a dynamic string (JIT purges
  those); use static class names or `cva`.
- **Type error in an `e2e` file during `type-check`** → e2e uses its own
  `e2e/tsconfig.json` and is excluded from the app program.

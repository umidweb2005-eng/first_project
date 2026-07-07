# Design System

The design system is the single source of truth for how the ERP looks and
behaves. It is intentionally **clean, modern, and enterprise-grade** — closer to
Apple's spacing discipline and Microsoft Fluent's consistency than to consumer
"flashy" UI.

> Scope note: This document covers the **frontend foundation only**. There is no
> backend integration, no business pages, and no ERP workflows here — just the
> reusable architecture every future module will build on.

## Principles

1. **Clarity over decoration.** No gradients, no glassmorphism, no neumorphism.
   Flat surfaces, soft shadows, and purposeful color.
2. **Consistency.** One button, one input, one table — used everywhere. Variants
   express intent (primary, destructive, success…), not novelty.
3. **Density where it matters.** Generous spacing for reading/forms; tighter,
   scannable density for data tables.
4. **Accessible by default.** Built on Radix primitives: focus management, ARIA,
   keyboard navigation, and `prefers-reduced-motion` support come for free.
5. **Theme-able.** Light, Dark, and System themes driven by CSS variables so the
   whole app switches instantly with no per-component branching.
6. **Token-driven.** Colors, spacing, radius, shadows, typography, and motion are
   defined once (in `src/config/*` and CSS variables) and consumed everywhere.

## Technology

| Concern            | Choice                                   |
| ------------------ | ---------------------------------------- |
| Framework          | Next.js (App Router)                     |
| Language           | TypeScript (strict)                      |
| Styling            | Tailwind CSS + CSS variables             |
| Component base     | shadcn/ui (Radix primitives)             |
| Icons              | lucide-react                             |
| Tables             | TanStack Table v8                        |
| Data fetching cfg  | TanStack Query (configuration only)      |
| Forms              | React Hook Form + Zod                    |
| Motion             | Framer Motion (subtle, functional)       |
| Charts             | Recharts                                 |

## Token layers

- **CSS variables** (`src/styles/globals.css`) — runtime theme values (colors,
  radius) that flip between light/dark. This is what Tailwind reads via
  `hsl(var(--token))`.
- **TS config tokens** (`src/config/*`) — the documented source of truth and raw
  values for JS contexts (charts, canvas). Kept in sync with the CSS variables
  and `tailwind.config.ts`.

See the companion docs:

- [`COLOR_SYSTEM.md`](./COLOR_SYSTEM.md)
- [`TYPOGRAPHY.md`](./TYPOGRAPHY.md)
- [`LAYOUT_STANDARD.md`](./LAYOUT_STANDARD.md)
- [`COMPONENT_GUIDELINES.md`](./COMPONENT_GUIDELINES.md)
- [`TABLE_STANDARD.md`](./TABLE_STANDARD.md)
- [`FORM_STANDARD.md`](./FORM_STANDARD.md)
- [`FRONTEND_ARCHITECTURE.md`](./FRONTEND_ARCHITECTURE.md)
- [`ROUTING_STRUCTURE.md`](./ROUTING_STRUCTURE.md)

## Elevation & shadows

Shadows are soft and low-opacity (see `src/config/shadows.ts`). Semantic levels:

| Level      | Token         | Use                          |
| ---------- | ------------- | ---------------------------- |
| `flat`     | `shadow-xs`   | Cards at rest                |
| `raised`   | `shadow-sm`   | Hover cards, dropdowns       |
| `floating` | `shadow-md`   | Popovers, menus              |
| `overlay`  | `shadow-lg`   | Dialogs, drawers             |

## Border radius

A single base variable `--radius: 0.5rem` derives the whole scale
(`sm`/`md`/`lg`/`xl`). Change it once to re-round the entire UI.

## Motion

Motion is short and standard-eased (see `src/config/animations.ts`). Presets:
`fadeVariants`, `fadeUpVariants`, `scaleVariants`, `staggerContainer`. All motion
is disabled under `prefers-reduced-motion` (handled globally in `globals.css`).

## Do / Don't

- ✅ Use semantic variants (`destructive`, `success`) to communicate intent.
- ✅ Reuse existing components; extend via `className` (merged with `cn`).
- ✅ Keep new tokens in the config/CSS-variable layer.
- ❌ Don't hardcode hex colors in components — use semantic Tailwind classes.
- ❌ Don't introduce gradients, glass, or heavy shadows.
- ❌ Don't fork a component to change one style; add a variant instead.

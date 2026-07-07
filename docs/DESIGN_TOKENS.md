# Design Tokens

Every visual value in the app derives from a **centralized token**. Components
never hardcode colors, spacing, radii, shadows, z-index, icon sizes, or motion.
Tokens live in `src/config/*` (the source of truth for JS/TS) and are mirrored
into Tailwind (`tailwind.config.ts`) and CSS variables (`src/styles/globals.css`).

## Token map

| Token group   | Source file                | Tailwind / CSS surface                     |
| ------------- | -------------------------- | ------------------------------------------ |
| Colors        | `config/colors.ts`         | CSS vars + `bg-*`/`text-*` semantic classes |
| Typography    | `config/typography.ts`     | `font-*`, `text-*`                          |
| Spacing       | `config/spacing.ts`        | `p-*`, `m-*`, `gap-*`                       |
| Radius        | `config/radius.ts`         | `rounded-*` (`--radius` base)              |
| Elevation     | `config/shadows.ts`        | `shadow-*`                                  |
| Motion        | `config/animations.ts` + `config/motion.ts` | Framer variants + CSS timings |
| Breakpoints   | `config/breakpoints.ts`    | `sm:`/`md:`/`lg:`/`xl:`/`2xl:`             |
| **Z-index**   | `config/z-index.ts`        | `z-sticky`, `z-overlay`, `z-popover`, …    |
| **Icon sizes**| `config/icon-sizes.ts`     | `size-icon-xs` … `size-icon-2xl`          |

## Z-index scale

Semantic stacking order — **never** hardcode `z-50` etc.

| Layer     | Value | Used by                              |
| --------- | ----- | ------------------------------------ |
| `hide`    | -1    | decorative backgrounds               |
| `base`    | 0     | default content                      |
| `docked`  | 10    | sticky table header                  |
| `sticky`  | 30    | navbar, sidebar rail                 |
| `banner`  | 40    | floating bulk-action bar             |
| `overlay` | 50    | dialog/drawer + scrims               |
| `popover` | 60    | dropdown, select, popover, context menu |
| `toast`   | 70    | toasts                               |
| `tooltip` | 80    | tooltips                             |

```tsx
// ✅ semantic
<div className="z-overlay" />
// ❌ magic number
<div className="z-50" />
```

## Icon sizes

| Token  | px | Class            |
| ------ | -- | ---------------- |
| `xs`   | 12 | `size-icon-xs`   |
| `sm`   | 14 | `size-icon-sm`   |
| `md`   | 16 | `size-icon-md`   |
| `lg`   | 20 | `size-icon-lg`   |
| `xl`   | 24 | `size-icon-xl`   |
| `2xl`  | 32 | `size-icon-2xl`  |

Most controls target `md` (16px) via the `[&_svg]:size-4` convention baked into
Button, menu items, and inputs.

## Motion

- **Primitives** (`config/animations.ts`): `duration`, `easing`, and Framer
  Motion `Variants` (`fadeVariants`, `fadeUpVariants`, `scaleVariants`,
  `staggerContainer`).
- **Semantic** (`config/motion.ts`): `motion.interaction`, `motion.overlay`,
  `motion.page`, plus `durationMs` and `easingCss` for CSS/JS timing strings.
- Always gate non-essential motion on `useReducedMotion()`; the global
  stylesheet also neutralizes animation under `prefers-reduced-motion: reduce`.

## Adding or changing a token

1. Edit the relevant `src/config/*` file (source of truth).
2. Mirror the value in `tailwind.config.ts` and/or the CSS variables in
   `src/styles/globals.css` (colors/radius are CSS-variable driven).
3. Reference it via the semantic class/token — never a raw value.
4. If it is a new **color role**, add it to both `:root` and `.dark`.

See also: `COLOR_SYSTEM.md`, `TYPOGRAPHY.md`, and the **Design Tokens** section
in Storybook.

# Color System

Colors are **semantic** and **theme-driven**. Components never reference raw hex
values; they use semantic Tailwind classes (`bg-primary`, `text-destructive`,
`border-border`, …) that resolve to CSS variables. This lets Light/Dark/System
themes swap instantly.

## Palette

Six ramps (50–950) are defined in `src/config/colors.ts`:

| Ramp        | Role                                             | Base (500/600) |
| ----------- | ------------------------------------------------ | -------------- |
| **Primary** | Primary actions, active nav, links (enterprise blue) | `#2563eb` |
| **Success** | Positive states, confirmations (green)           | `#10b981`      |
| **Danger**  | Destructive actions, errors (red)                | `#ef4444`      |
| **Warning** | Caution, pending, non-blocking (amber)           | `#f59e0b`      |
| **Info**    | Informational callouts (cyan)                    | `#06b6d4`      |
| **Neutral** | Surfaces, borders, text (slate gray)             | `#64748b`      |

## Semantic tokens (CSS variables)

Declared in `src/styles/globals.css` as HSL channels so Tailwind can apply alpha
(`hsl(var(--primary) / 0.1)`). The same variables are overridden under `.dark`.

| Token                          | Meaning                                  |
| ------------------------------ | ---------------------------------------- |
| `--background` / `--foreground`| Page surface / primary text              |
| `--card` / `--card-foreground` | Card surface / text                      |
| `--popover` / `-foreground`    | Floating surfaces (menus, popovers)      |
| `--primary` / `-foreground`    | Primary action color / text on it        |
| `--secondary` / `-foreground`  | Subtle neutral surface / text            |
| `--muted` / `-foreground`      | Quiet backgrounds / secondary text       |
| `--accent` / `-foreground`     | Hover/active neutral highlight           |
| `--destructive` / `-foreground`| Danger / text on it                      |
| `--success` / `-foreground`    | Success / text on it                     |
| `--warning` / `-foreground`    | Warning / text on it                     |
| `--info` / `-foreground`       | Info / text on it                        |
| `--border`, `--input`, `--ring`| Lines, input borders, focus ring         |
| `--sidebar-*`                  | Sidebar-specific surface/accent/border   |
| `--chart-1` … `--chart-5`      | Categorical chart series                 |

## Usage in Tailwind

```tsx
<div className="bg-card text-card-foreground border-border" />
<span className="text-destructive" />
<Badge className="bg-primary/10 text-primary" /> {/* tinted */}
```

## Charts

For canvas/SVG contexts that need raw values, use `chartSeries` from
`src/config/colors.ts`, or the `--chart-*` CSS variables inside Recharts:

```tsx
<Area stroke="hsl(var(--chart-1))" fill="url(#fill)" />
```

## Accessibility

- Text/background pairs target **WCAG AA** contrast. `*-foreground` tokens are
  chosen to sit legibly on their partner surface in both themes.
- Never communicate state with color alone — pair with an icon, label, or badge
  text (e.g. status badges render a dot **and** a label).
- The focus ring (`--ring`) is applied globally via `:focus-visible`.

## Adding or changing colors

1. Update the ramp in `src/config/colors.ts` (keeps the documented values).
2. Update the corresponding `--token` in **both** `:root` and `.dark` in
   `src/styles/globals.css`.
3. If it's a new semantic role, map it in `tailwind.config.ts` under
   `theme.extend.colors`.

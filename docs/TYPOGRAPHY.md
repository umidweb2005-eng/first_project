# Typography

Typography is defined in `src/config/typography.ts` and `tailwind.config.ts`, and
loaded via `next/font` in `src/app/layout.tsx`.

## Fonts

| Family     | Variable       | Font           | Use                              |
| ---------- | -------------- | -------------- | -------------------------------- |
| Sans (UI)  | `--font-sans`  | Inter          | All UI text                      |
| Mono       | `--font-mono`  | JetBrains Mono | IDs, codes, numeric table cells  |

Both are loaded with `display: "swap"` and exposed as CSS variables so Tailwind's
`font-sans` / `font-mono` resolve correctly and there's no FOUT flash.

## Type scale

Matches Tailwind's scale with one extra small step (`2xs`):

| Class      | Size / line-height | Typical use                 |
| ---------- | ------------------ | --------------------------- |
| `text-2xs` | 11px / 16px        | Dense metadata, tags        |
| `text-xs`  | 12px / 16px        | Captions, table headers     |
| `text-sm`  | 14px / 20px        | **Body / default UI text**  |
| `text-base`| 16px / 24px        | Emphasized body             |
| `text-lg`  | 18px / 28px        | Card titles, H3             |
| `text-xl`  | 20px / 28px        | H2                          |
| `text-2xl` | 24px / 32px        | Page titles (H1)            |
| `text-3xl` | 30px / 36px        | Display small               |
| `text-4xl` | 36px / 40px        | Display large (marketing)   |

> The ERP UI default is `text-sm`. Reserve larger sizes for headings.

## Weights

`normal` 400 · `medium` 500 · `semibold` 600 · `bold` 700. Prefer `medium` for
labels/controls and `semibold` for headings. Avoid `bold` inside dense UI.

## Text roles (recommended recipes)

From `textRoles` in `src/config/typography.ts` — use these class recipes for a
consistent hierarchy:

| Role        | Classes                              |
| ----------- | ------------------------------------ |
| `displayLg` | `text-4xl font-bold tracking-tight`  |
| `h1`        | `text-2xl font-semibold tracking-tight` |
| `h2`        | `text-xl font-semibold tracking-tight`  |
| `h3`        | `text-lg font-semibold`              |
| `body`      | `text-sm font-normal`                |
| `label`     | `text-sm font-medium`                |
| `caption`   | `text-xs text-muted-foreground`      |
| `code`      | `font-mono text-sm`                  |

## Numeric alignment

Use `tabular-nums` (utility defined in `globals.css`) for columns of numbers so
digits align — especially in tables and stats.

```tsx
<span className="font-mono tabular-nums">{formatCurrency(value)}</span>
```

## Guidelines

- ✅ Use `text-muted-foreground` for secondary text, not a lighter gray hex.
- ✅ Keep line length readable (`ContentContainer` constrains width).
- ✅ Use `tracking-tight` on large headings only.
- ❌ Don't mix more than 2–3 sizes in a single component.

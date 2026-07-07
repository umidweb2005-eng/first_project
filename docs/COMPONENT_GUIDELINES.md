# Component Guidelines

How to build and use components so the library stays consistent, accessible, and
reusable.

## Authoring rules

1. **One responsibility.** A component does one thing; compose for complex UI.
2. **Accept `className`** and merge it last with `cn(...)` so callers can extend
   styles without forking.
3. **Forward refs** on interactive/DOM-wrapping components (`React.forwardRef`).
4. **Variants via CVA.** Use `class-variance-authority` for visual variants and
   sizes (see `button.tsx`, `badge.tsx`, `alert.tsx`).
5. **Controlled + uncontrolled.** Custom stateful components support both via
   `useControllableState` (`value`/`defaultValue`/`onChange`).
6. **Accessibility first.** Prefer Radix primitives. Provide labels, `aria-*`,
   keyboard handling, and visible focus (global `:focus-visible` ring).
7. **No backend coupling.** Components receive data/handlers via props; they
   never fetch.
8. **Document props** with JSDoc, especially non-obvious ones.

## Standard prop patterns

| Prop            | Meaning                                             |
| --------------- | --------------------------------------------------- |
| `className`     | Extra classes, merged last                          |
| `variant`       | Visual intent (`default`, `destructive`, …)         |
| `size`          | Density (`sm`, `default`, `lg`, …)                  |
| `asChild`       | Render as the child element via Radix `Slot`        |
| `invalid`       | Error styling + `aria-invalid` (form inputs)        |
| `loading`       | Async/pending state (buttons)                       |
| `value` / `defaultValue` / `onChange` | Controlled/uncontrolled state |

## Component catalog

### Primitives (`components/ui`)

`Button`, `Input`, `Textarea`, `Label`, `Select`, `Combobox`, `Checkbox`,
`Switch`, `RadioGroup`, `DatePicker` / `DateRangePicker`, `Calendar`, `Card`,
`Badge`, `Avatar`, `Separator`, `ScrollArea`, `Tabs`, `Accordion`, `Alert`,
`Tooltip` (+ `SimpleTooltip`), `Popover`, `DropdownMenu`, `ContextMenu`,
`Dialog`, `Modal`, `Drawer`, `Command`, `Collapsible`, `Table` primitives,
`ConfirmationDialog`.

### Feedback (`components/feedback`)

`Spinner` / `LoadingOverlay`, `Skeleton` / `SkeletonText` / `SkeletonCard`,
`EmptyState`, `ErrorState`.

### Navigation (`components/navigation`)

`Breadcrumb` / `Breadcrumbs`, `Pagination`, `SearchInput`.

### Table (`components/table`)

`DataTable` + `DataTableColumnHeader`, toolbar, faceted filter, view options,
row actions, bulk actions, and a generic `FilterPanel`. See
[`TABLE_STANDARD.md`](./TABLE_STANDARD.md).

### Forms (`components/forms`)

`Form` primitives + connected fields (`TextField`, `SelectField`, …). See
[`FORM_STANDARD.md`](./FORM_STANDARD.md).

### Layout (`components/layout`)

`AppShell`, `Sidebar`, `Navbar`, `PageHeader`, `ContentContainer`,
`DashboardLayout`, `SettingsLayout`, `AuthLayout`, `ThemeToggle`,
`CompanySelector`. See [`LAYOUT_STANDARD.md`](./LAYOUT_STANDARD.md).

## Examples

### Button

```tsx
<Button>Save</Button>
<Button variant="destructive" leftIcon={<Trash2 />}>Delete</Button>
<Button loading>Saving…</Button>
<Button asChild><Link href="/dashboard">Open</Link></Button>
```

### Badge (status)

```tsx
<Badge variant="success" dot>Active</Badge>
<Badge variant="warning">Pending</Badge>
```

### Overlays

```tsx
// Simple controlled modal
<Modal open={open} onOpenChange={setOpen} title="Edit" footer={<Button>Save</Button>}>
  …
</Modal>

// Imperative confirm
const confirm = useConfirm();
if (await confirm({ title: "Delete?", variant: "destructive" })) { … }
```

### Toast

```tsx
const { toast } = useToast();
toast.success("Saved");
toast.error("Failed", { description: "Please retry." });
```

## Accessibility checklist

- [ ] Reachable and operable by keyboard (Tab/Shift+Tab/Enter/Esc/Arrows).
- [ ] Visible focus ring.
- [ ] Labels/`aria-label` for icon-only controls.
- [ ] Correct roles (Radix handles most: menus, dialogs, tabs…).
- [ ] Color is never the only signal.
- [ ] Respects reduced motion.

## Anti-patterns

- ❌ Copy-pasting a component to tweak one style — add a variant/prop.
- ❌ Inline hex colors or magic pixel values — use tokens/utilities.
- ❌ Fetching data inside a presentational component.
- ❌ Suppressing focus outlines without an accessible replacement.

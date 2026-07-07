# Component Reference

Index of every reusable component. Each has a colocated `*.stories.tsx` with
full documentation (Purpose, Usage, Props, Accessibility, Variants, Best
practices, Common mistakes) — run `npm run storybook` to browse them.

> Detailed prop tables are auto-generated in Storybook (autodocs) from the
> component TypeScript types + JSDoc.

## UI primitives (`src/components/ui`)

| Component | Story | Purpose |
| --------- | ----- | ------- |
| Button | `UI/Button` | Primary action control (variants, sizes, loading, icons, `asChild`) |
| Input | `UI/Input` | Single-line text entry with adornments + `invalid` |
| Textarea | `UI/Textarea` | Multi-line entry with optional `autoResize` |
| Label | — | Accessible form label (`required` marker) |
| Select | `UI/Select` | Single-select dropdown (grouping, `invalid`) |
| Combobox | `UI/Combobox` | Searchable single-select |
| Checkbox | `UI/Checkbox` | Binary/indeterminate selection |
| Switch | `UI/Switch` | Instant on/off toggle |
| Radio | `UI/Radio` | One-of-several selection |
| Calendar | (via Date Picker) | Month grid date selection |
| Date Picker | `UI/Date Picker` | Single date + range pickers |
| Modal | `UI/Modal` | Prop-driven dialog wrapper |
| Dialog | `UI/Dialog` | Composable modal primitives |
| Drawer | `UI/Drawer` | Edge-anchored overlay panel (4 sides) |
| Card | `UI/Card` | Content surface (header/content/footer) |
| Badge | `UI/Badge` | Status/label chip (+ dot) |
| Avatar | `UI/Avatar` | User image with initials fallback (sizes) |
| Tooltip | `UI/Tooltip` | Hover/focus hint (+ `SimpleTooltip`) |
| Popover | `UI/Popover` | Non-modal floating surface |
| Dropdown Menu | `UI/Dropdown Menu` | Action menu from a trigger |
| Context Menu | `UI/Context Menu` | Right-click actions |
| Tabs | `UI/Tabs` | Panel switching (pill/underline) |
| Accordion | `UI/Accordion` | Progressive disclosure |
| Alert | `UI/Alert` | Inline contextual message (severity-aware live region) |
| Confirmation Dialog | `UI/Confirmation Dialog` | Confirm consequential actions |
| Collapsible | — | Show/hide region (used by sidebar) |
| Scroll Area | — | Styled scroll container |
| Separator | — | Divider |
| Table | (via DataTable) | Semantic table primitives |
| Command | (via Combobox) | cmdk command list |

## Table (`src/components/table`)

| Component | Story | Purpose |
| --------- | ----- | ------- |
| DataTable | `Table/DataTable` | The standard enterprise table (sort, filter, paginate, select, row/bulk actions, column visibility, sticky header, a11y) |
| FilterPanel | — | Generic drawer-based filter surface |

## Feedback (`src/components/feedback`)

| Component | Story | Purpose |
| --------- | ----- | ------- |
| Spinner / LoadingOverlay | `Feedback/Loading` | Indeterminate loading |
| Skeleton | `Feedback/Skeleton` | Content-shaped placeholders |
| Empty State | `Feedback/Empty State` | No-content guidance |
| Error State | `Feedback/Error State` | Failure + retry |
| Toast | `Feedback/Toast` | Transient result feedback (Sonner) |

## Navigation (`src/components/navigation`)

| Component | Story | Purpose |
| --------- | ----- | ------- |
| Breadcrumb | `Navigation/Breadcrumb` | Location trail |
| Pagination | `Navigation/Pagination` | Page navigation + page size |
| Search Input | `Navigation/Search Input` | Debounced search field |

## Layout (`src/components/layout`)

| Component | Purpose |
| --------- | ------- |
| AppShell | Sidebar + navbar + content shell |
| Sidebar | Collapsible, nested navigation rail |
| Navbar | Top bar (search, notifications, theme, profile, company) |
| PageHeader | Title/description/breadcrumbs/actions |
| ContentContainer | Width-constrained content wrapper |
| DashboardLayout / SettingsLayout / AuthLayout | Page-level layouts |
| ThemeToggle | Light/Dark/System switcher |

## Forms (`src/components/forms`)

| Export | Purpose |
| ------ | ------- |
| Form primitives | `Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage` |
| Connected fields | `TextField`, `TextareaField`, `SelectField`, `ComboboxField`, `DateField`, `CheckboxField`, `SwitchField`, `RadioGroupField` |

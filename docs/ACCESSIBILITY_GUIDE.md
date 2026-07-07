# Accessibility Guide

Accessibility (a11y) is a baseline requirement, not an afterthought. Target:
**WCAG 2.1 AA**. Most primitives are built on Radix UI, which provides correct
roles, focus management, and keyboard support out of the box — this guide
covers how we use them and the project-specific rules.

## Principles

1. **Everything is keyboard operable.** No mouse-only interactions.
2. **Visible focus everywhere.** A global `:focus-visible` ring is defined in
   `globals.css`; never remove it without an equivalent replacement.
3. **Semantics first.** Prefer native elements and correct ARIA roles over
   `div`s with click handlers.
4. **Never rely on color alone** to convey meaning — pair with text/icon.
5. **Respect user preferences** — reduced motion, color scheme.

## Keyboard interaction matrix

| Component            | Keys                                                    |
| -------------------- | ------------------------------------------------------- |
| Button               | Enter / Space activate                                  |
| Dialog / Modal / Drawer | Esc closes; Tab cycles **within** (focus trapped); focus returns to trigger |
| Dropdown / Context menu | Arrow keys, type-ahead, Enter select, Esc close      |
| Select / Combobox    | Arrows, type-ahead, Enter select, Esc close             |
| Tabs                 | Arrow keys move; Home/End jump                          |
| Accordion            | Enter/Space toggle; Arrows move between headers         |
| Radio group          | Arrows move + select within the group                   |
| Calendar / Date picker | Arrows by day, PageUp/Down by month                   |
| DataTable            | Tab through interactive controls; sort menus are buttons |
| Pagination           | Tab to controls; Enter/Space activate                   |

## Focus management

- **Focus trapping**: Dialog, Modal, Drawer, and menus trap focus while open and
  restore focus to the trigger on close (Radix).
- **Focus order** follows DOM order; we do not use positive `tabIndex`.
- **Skip-to-content**: add a skip link when full pages are built on top of the
  shell (foundation-level TODO documented here).

## ARIA conventions

- Icon-only controls **must** have an `aria-label` (e.g. navbar bell, row-action
  trigger, pagination arrows, sidebar collapse).
- Inputs use `aria-invalid` when `invalid`; errors are linked via
  `aria-describedby` (handled by the form field wrappers).
- The current page/route uses `aria-current="page"` (sidebar, breadcrumb,
  pagination).
- Decorative icons are `aria-hidden`.

## Live regions

| Pattern          | Behaviour                                                  |
| ---------------- | ---------------------------------------------------------- |
| `Alert` (danger/warning) | `role="alert"` + `aria-live="assertive"` — interrupts |
| `Alert` (default/info/success) | `role="status"` + `aria-live="polite"`          |
| `Spinner` / `LoadingOverlay` | `role="status"` + `sr-only` label               |
| `DataTable` (loading)  | `aria-busy` on the table while skeletons render     |
| `Toast` (Sonner)  | polite live region, keyboard dismissible                  |

## Color & contrast

- Semantic `*-foreground` tokens are chosen to meet AA (≥ 4.5:1 body, ≥ 3:1
  large text / UI) against their partner surface in **both** themes.
- `text-muted-foreground` is the minimum-contrast text token — do not go lighter.
- Status is always conveyed by **text + icon**, with color as reinforcement
  (badges render a label; the dot is supplementary).

## Audit results (this pass)

Improvements applied without changing public component APIs:

- **Alert** now selects `role`/`aria-live` by severity (assertive for
  danger/warning, polite otherwise) instead of always asserting.
- **Table headers** (`<th>`) now carry `scope="col"` for correct screen-reader
  table navigation.
- **DataTable** sets `aria-busy` while loading so assistive tech is informed.
- **Z-index** centralization ensures overlays stack predictably (tooltips above
  popovers above overlays), preventing focus/reading-order surprises.

### Known follow-ups (documented, not blocking)

- Add a global **skip-to-content** link once real page content exists.
- Consider roving-tabindex keyboard navigation **between** DataTable rows for
  power users (today, row actions are the keyboard path; `onRowClick` is a
  mouse convenience — always provide an equivalent button).

## How to test a11y

- **Storybook**: the a11y (axe) panel runs on every story — fix reported
  violations.
- **Manual**: unplug the mouse and complete the flow with keyboard only; verify
  focus is always visible and never lost.
- **Screen reader**: spot-check with VoiceOver (macOS) / NVDA (Windows).
- **Automated**: assert roles/labels in unit tests (see `TESTING_GUIDE.md`).

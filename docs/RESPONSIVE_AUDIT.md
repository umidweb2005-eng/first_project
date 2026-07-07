# Responsive Audit

Review of every layout and component across **mobile**, **tablet**, and
**desktop**, with findings and the improvements made this pass.

## Breakpoints

Centralized in `src/config/breakpoints.ts` (mirrors Tailwind):

| Name | Min width | Notes                                            |
| ---- | --------- | ------------------------------------------------ |
| `sm` | 640px     |                                                  |
| `md` | 768px     | Company selector appears in navbar               |
| `lg` | 1024px    | **Sidebar switches from drawer → fixed rail**    |
| `xl` | 1280px    |                                                  |
| `2xl`| 1536px    |                                                  |

`MOBILE_BREAKPOINT = lg (1024)` is the pivot for the app shell. JS reads the
same values via `useBreakpoint` / `useIsMobile`, so CSS and logic never drift.

## Audit by area

| Area            | Mobile (<640)                    | Tablet (≥768)              | Desktop (≥1024)          | Status |
| --------------- | -------------------------------- | -------------------------- | ------------------------ | ------ |
| **AppShell**    | Sidebar = off-canvas drawer; content full-width | drawer still (until lg) | Fixed collapsible rail; content offset | ✅ |
| **Navbar**      | Hamburger + search; company selector hidden | + company selector (md) | Full bar | ✅ |
| **Sidebar**     | Drawer, full labels              | Drawer                     | Rail, collapsible to icons | ✅ |
| **PageHeader**  | Title/description/actions stack (`flex-col`) | Row layout (`sm:flex-row`) | Row layout | ✅ |
| **DataTable**   | Horizontal scroll; toolbar wraps; sticky header | same, more room | full | ✅ |
| **Dialog/Modal**| Near full-width with margins; footer stacks | centered, max-width | centered | ✅ |
| **Drawer**      | 3/4-width panel (`w-3/4`), max `sm` | anchored panel | anchored panel | ✅ |
| **Pagination**  | Controls wrap; summary stacks (`flex-col-reverse`) | row | row | ✅ |
| **Forms**       | Single column; full-width controls | single column | single/2-col as composed | ✅ |
| **Tabs**        | Scrollable when overflowing      | inline                     | inline | ✅ |
| **SettingsLayout** | Sub-nav scrolls horizontally on top; content below | sidebar sub-nav appears (lg) | two-column | ✅ |
| **AuthLayout**  | Single column (brand panel hidden) | single column            | Split two-column (`lg:grid-cols-2`) | ✅ |

## Findings & improvements

- The layout system already handled all three breakpoints correctly; the mobile
  drawer + fixed-rail pivot at `lg` is the key responsive behavior and works via
  `useIsMobile`.
- **Storybook**: added `mobile / tablet / desktop / wide` viewports to the
  toolbar so every component/story can be checked at each size during review.
- **Touch targets**: interactive controls meet a ≥ 32–36px height (Button
  `sm`=32px, default=36px; icon buttons 32–36px), comfortable for touch.
- **No fixed pixel widths** on content containers — they use `max-w-*` + fluid
  width, so nothing overflows on small screens.
- **DataTable** relies on horizontal scroll on narrow screens rather than
  hiding columns; teams can hide low-priority columns via the built-in column
  visibility menu.

## Guidelines for new UI

- Design **mobile-first**; layer `md:`/`lg:` enhancements.
- Use `useIsMobile` / `useBreakpoint` for JS-driven responsive branching (never
  a hardcoded width).
- Verify each new story at the `mobile` and `desktop` viewports in Storybook.
- Keep primary actions reachable without horizontal scrolling on mobile.

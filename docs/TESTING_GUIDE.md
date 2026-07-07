# Testing Guide

The testing foundation has two layers:

| Layer            | Tool                                   | Scope                          |
| ---------------- | -------------------------------------- | ------------------------------ |
| Unit / component | **Vitest** + **React Testing Library** | Components, hooks, utilities   |
| End-to-end       | **Playwright**                         | Full flows in a real browser   |

> No backend exists yet — tests never hit a network. Component tests render in
> jsdom; e2e tests run against the built static/SSR app.

## Commands

```bash
npm run test          # run unit tests once
npm run test:watch    # watch mode
npm run test:ui       # Vitest UI
npm run test:coverage # coverage report (v8)
npm run test:e2e      # Playwright e2e
npm run test:e2e:ui   # Playwright UI mode
```

## Unit / component tests (Vitest + RTL)

- Config: `vitest.config.ts` (jsdom env, `@` alias via `vite-tsconfig-paths`).
- Setup: `vitest.setup.ts` — registers jest-dom matchers, auto-cleanup, and
  **polyfills** browser APIs Radix needs in jsdom (`matchMedia`,
  `ResizeObserver`, `IntersectionObserver`, pointer capture, `scrollIntoView`).
- Location: colocate as `*.test.tsx` next to the component.

### Principles

- **Test behavior, not implementation.** Query by **role/label/text**, the way
  a user (and assistive tech) perceives the UI — not by class names or test ids
  (use `data-testid` only as a last resort).
- Prefer `@testing-library/user-event` over `fireEvent` for realistic input.
- Assert accessibility affordances (roles, `aria-*`, labels) as part of normal
  tests.

### Example

```tsx
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";

it("calls onClick", async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Save</Button>);
  await user.click(screen.getByRole("button", { name: "Save" }));
  expect(onClick).toHaveBeenCalledOnce();
});
```

Shipped examples: `button.test.tsx`, `input.test.tsx`,
`ui/dialog.test.tsx`, `ui/drawer.test.tsx`, `table/data-table.test.tsx`.

### Testing overlays (Dialog/Drawer/Select)

Radix renders content in a portal — query via `screen` (searches
`document.body`). Open with a click, assert `role="dialog"`, close with
`{Escape}`. The jsdom polyfills in setup make these interactions work.

## End-to-end tests (Playwright)

- Config: `playwright.config.ts` — `testDir: e2e/`, Chromium + mobile Chrome
  projects, and a `webServer` that runs `npm run build && npm run start`.
- E2E specs use their own `e2e/tsconfig.json` and are excluded from the app's
  type-check to avoid global type clashes with Vitest.

```ts
import { expect, test } from "@playwright/test";

test("landing links to dashboard", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /open dashboard/i }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
});
```

## What to test where

| Question                                   | Layer  |
| ------------------------------------------ | ------ |
| Does the component render/behave correctly? | Unit   |
| Are props/variants/states handled?          | Unit   |
| Is it keyboard/aria accessible?             | Unit   |
| Does a multi-page flow work in a browser?   | E2E    |
| Does routing/navigation work?               | E2E    |

## Coverage

`npm run test:coverage` (v8). Stories, barrels, `app/`, and type-only files are
excluded. Aim for meaningful coverage of component logic, not a vanity number.

## CI

All layers run in `.github/workflows/ci.yml`: `lint → type-check → test → build`,
plus a Storybook build and a Playwright job.

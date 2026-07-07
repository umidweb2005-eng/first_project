# How to Create a New Component

A concrete, copy-paste walkthrough. We'll add a hypothetical `Kbd` (keyboard
key) primitive. Adapt the steps for any component.

> Read `COMPONENT_WORKFLOW.md` for the *why*; this is the *how*.

## 1. Create the component

`src/components/ui/kbd.tsx`

```tsx
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const kbdVariants = cva(
  "inline-flex select-none items-center justify-center rounded border border-border bg-muted font-mono text-muted-foreground",
  {
    variants: {
      size: {
        sm: "h-5 min-w-5 px-1 text-2xs",
        md: "h-6 min-w-6 px-1.5 text-xs",
      },
    },
    defaultVariants: { size: "md" },
  }
);

export interface KbdProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof kbdVariants> {}

/** Kbd — renders a keyboard key/shortcut hint. */
const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ className, size, ...props }, ref) => (
    <kbd ref={ref} className={cn(kbdVariants({ size }), className)} {...props} />
  )
);
Kbd.displayName = "Kbd";

export { Kbd, kbdVariants };
```

Rules applied: tokens only, `cva` variants, `forwardRef`, merged `className`,
JSDoc on the component.

## 2. Export from the barrel

`src/components/ui/index.ts`

```ts
export * from "./kbd";
```

## 3. Add a story

`src/components/ui/kbd.stories.tsx`

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Kbd } from "./kbd";

const meta = {
  title: "UI/Kbd",
  component: Kbd,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "**Purpose** — Show a keyboard key/shortcut. **A11y** — decorative; " +
          "announce the shortcut in the action's own label. **Best practice** — " +
          "pair with the command it triggers. **Common mistake** — using it as " +
          "an interactive control (it isn't one).",
      },
    },
    layout: "centered",
  },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: "⌘K" } };
export const Small: Story = { args: { children: "Esc", size: "sm" } };
```

## 4. Add a test

`src/components/ui/kbd.test.tsx`

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Kbd } from "./kbd";

describe("Kbd", () => {
  it("renders the key text", () => {
    render(<Kbd>⌘K</Kbd>);
    expect(screen.getByText("⌘K")).toBeInTheDocument();
  });
});
```

## 5. Verify

```bash
npm run lint && npm run type-check && npm run test && npm run build
npm run storybook   # eyeball it + check the a11y panel
```

## Checklist

- [ ] Tokens only, `cn`, `forwardRef`, `className` merged
- [ ] Barrel export
- [ ] Story with variants + docs description (autodocs)
- [ ] JSDoc on props
- [ ] Test colocated
- [ ] a11y panel clean
- [ ] gates green

## Tips

- Interactive/overlay components → wrap a **Radix** primitive (don't reinvent
  focus trapping/keyboard handling).
- Controlled + uncontrolled → use `useControllableState`.
- New visual value needed → add a **token** first (`DESIGN_TOKENS.md`), don't
  hardcode.

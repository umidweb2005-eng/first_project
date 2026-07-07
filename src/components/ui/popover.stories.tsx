import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "./button";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

const description = `
**Purpose** — Floating, non-modal surface anchored to a trigger for small,
optional interactions. Built on Radix Popover.

**Accessibility** — Focus moves into the popover; Esc closes and returns focus.
Unlike a Dialog it does not trap focus or block the page.

**Best practices** — Use for lightweight controls (a small form, a picker);
escalate to a Dialog for critical/modal flows.

**Common mistakes** — Cramming large forms into a popover; using it for critical
confirmations (use Dialog).
`;

const meta = {
  title: "UI/Popover",
  component: Popover,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <p className="text-sm">Quick, non-modal content anchored to the trigger.</p>
      </PopoverContent>
    </Popover>
  ),
};

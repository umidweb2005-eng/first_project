import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "./button";
import {
  SimpleTooltip,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";

const description = `
**Purpose** — Reveal a short, supplementary hint on hover/focus. Built on Radix
Tooltip.

**Accessibility** — Shows on hover **and** keyboard focus; content is linked to
the trigger. Never put essential or interactive content in a tooltip.
Requires a \`TooltipProvider\` ancestor (mounted once in the AppShell).

**Best practices** — Use \`SimpleTooltip\` for one-line hints; keep under ~10
words.

**Common mistakes** — Interactive content inside a tooltip; tooltips on
touch-only targets (no hover).
`;

const meta = {
  title: "UI/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover or focus me</Button>
      </TooltipTrigger>
      <TooltipContent>Adds a new warehouse zone</TooltipContent>
    </Tooltip>
  ),
};

export const Simple: Story = {
  render: () => (
    <SimpleTooltip content="Delete permanently">
      <Button variant="outline">With SimpleTooltip</Button>
    </SimpleTooltip>
  ),
};

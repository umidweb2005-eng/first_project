import type { Meta, StoryObj } from "@storybook/react";

import { Badge } from "./badge";

const description = `
**Purpose** — Compact status/label chip.

**Variants** — \`default\`, \`secondary\`, \`success\`, \`warning\`, \`danger\`,
\`info\`, \`outline\`, plus solid variants. \`dot\` adds a leading status dot.

**Accessibility** — Decorative by default; status is conveyed by **text**, not
color alone (the \`dot\` is supplementary). For live status changes, place the
badge inside an \`aria-live\` region.

**Best practices** — Keep labels to 1–2 words; choose the variant by semantic
meaning (success/warning/danger), not aesthetics.

**Common mistakes** — Communicating state with color only; long sentences.
`;

const meta = {
  title: "UI/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "Badge" },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "success",
        "warning",
        "danger",
        "info",
        "outline",
        "solid-primary",
        "solid-success",
        "solid-danger",
      ],
    },
    dot: { control: "boolean" },
  },
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

export const WithDot: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="success" dot>Active</Badge>
      <Badge variant="warning" dot>Pending</Badge>
      <Badge variant="danger" dot>Blocked</Badge>
    </div>
  ),
};

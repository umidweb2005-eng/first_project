import type { Meta, StoryObj } from "@storybook/react";

import { RadioGroup, RadioGroupItem } from "./radio-group";
import { Label } from "./label";

const description = `
**Purpose** — Choose exactly one option from a small visible set. Built on Radix
RadioGroup.

**Accessibility** — Arrow keys move between options within the group; only one
is tabbable. Each item needs an associated label.

**Best practices** — Use for 2–5 mutually exclusive options; for more, prefer a
\`Select\`/\`Combobox\`.

**Common mistakes** — Radios for multi-select (use checkboxes); unlabeled items.
`;

const meta = {
  title: "UI/Radio",
  component: RadioGroup,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="standard">
      {[
        ["standard", "Standard shipping"],
        ["express", "Express shipping"],
        ["overnight", "Overnight"],
      ].map(([value, label]) => (
        <div key={value} className="flex items-center gap-2">
          <RadioGroupItem value={value} id={value} />
          <Label htmlFor={value}>{label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
};

export const Disabled: Story = {
  render: () => (
    <RadioGroup defaultValue="a" disabled>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="a" id="ra" />
        <Label htmlFor="ra">Option A</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="b" id="rb" />
        <Label htmlFor="rb">Option B</Label>
      </div>
    </RadioGroup>
  ),
};

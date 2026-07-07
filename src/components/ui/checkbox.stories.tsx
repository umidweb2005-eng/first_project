import type { Meta, StoryObj } from "@storybook/react";

import { Checkbox } from "./checkbox";
import { Label } from "./label";

const description = `
**Purpose** — Binary (or indeterminate) selection. Built on Radix Checkbox.

**Accessibility** — Associate a \`<Label htmlFor>\` with the checkbox \`id\`.
Keyboard: Space toggles. Supports the \`indeterminate\` state for
"select-all" patterns.

**Best practices** — Use for independent on/off choices and multi-select lists;
use \`Switch\` for immediate settings toggles.

**Common mistakes** — Missing label; using a checkbox where a switch is clearer.
`;

const meta = {
  title: "UI/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="c1" />
      <Label htmlFor="c1">Accept terms</Label>
    </div>
  ),
};

export const Checked: Story = { render: () => <Checkbox defaultChecked /> };
export const Indeterminate: Story = { render: () => <Checkbox checked="indeterminate" /> };
export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Checkbox disabled />
      <Checkbox disabled defaultChecked />
    </div>
  ),
};

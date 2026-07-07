import type { Meta, StoryObj } from "@storybook/react";

import { Switch } from "./switch";
import { Label } from "./label";

const description = `
**Purpose** — Toggle a setting on/off with immediate effect. Built on Radix
Switch.

**Accessibility** — Has \`role="switch"\`; keyboard: Space/Enter toggles.
Associate a label via \`<Label htmlFor>\`.

**Best practices** — Use for instant settings (e.g. "Email notifications"); use
\`Checkbox\` for form selections that submit later.

**Common mistakes** — Using a switch inside a form that requires a submit; no
visible label.
`;

const meta = {
  title: "UI/Switch",
  component: Switch,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Switch id="s1" />
      <Label htmlFor="s1">Enable notifications</Label>
    </div>
  ),
};

export const Checked: Story = { render: () => <Switch defaultChecked /> };
export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Switch disabled />
      <Switch disabled defaultChecked />
    </div>
  ),
};

import type { Meta, StoryObj } from "@storybook/react";

import { Combobox } from "./combobox";

const description = `
**Purpose** — Searchable single-select for medium/large option lists. Built from
Popover + Command (cmdk).

**Props** — \`options\`, \`value\`/\`defaultValue\`, \`onChange\`,
\`placeholder\`, \`searchPlaceholder\`, \`clearable\`, \`invalid\`.

**Accessibility** — \`role="combobox"\` trigger with \`aria-expanded\`; the list
is keyboard navigable with type-ahead filtering; selection is announced.

**Best practices** — Prefer over \`Select\` when there are many options or search
helps; provide concise labels.

**Common mistakes** — Using it for 2–3 options (use Select/Radio); no empty
message.
`;

const options = [
  { label: "Receiving", value: "receiving" },
  { label: "Storage", value: "storage" },
  { label: "Picking", value: "picking" },
  { label: "Packing", value: "packing" },
  { label: "Shipping", value: "shipping" },
  { label: "Returns", value: "returns" },
];

const meta = {
  title: "UI/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  args: { options, placeholder: "Select zone…" },
  argTypes: { invalid: { control: "boolean" }, disabled: { control: "boolean" } },
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (args) => <Combobox {...args} className="w-64" /> };
export const Invalid: Story = { render: (args) => <Combobox {...args} invalid className="w-64" /> };
export const Disabled: Story = { render: (args) => <Combobox {...args} disabled className="w-64" /> };

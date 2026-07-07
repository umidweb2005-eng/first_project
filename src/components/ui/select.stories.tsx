import type { Meta, StoryObj } from "@storybook/react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./select";

const description = `
**Purpose** — Choose a single value from a fixed list (built on Radix Select).

**Usage**
\`\`\`tsx
<Select onValueChange={setV}>
  <SelectTrigger><SelectValue placeholder="Pick…" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="a">Option A</SelectItem>
  </SelectContent>
</Select>
\`\`\`

**Accessibility** — Full keyboard support (Arrow keys, type-ahead, Enter,
Esc) and screen-reader semantics via Radix. \`SelectTrigger\` accepts
\`invalid\` for \`aria-invalid\`.

**Best practices** — For many/searchable options use \`Combobox\` instead. Group
related options with \`SelectGroup\` + \`SelectLabel\`.

**Common mistakes** — Using Select for 20+ options (prefer Combobox); no
placeholder.
`;

const meta = {
  title: "UI/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Select a warehouse zone" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="receiving">Receiving</SelectItem>
        <SelectItem value="storage">Storage</SelectItem>
        <SelectItem value="picking">Picking</SelectItem>
        <SelectItem value="shipping">Shipping</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Grouped: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Select unit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Weight</SelectLabel>
          <SelectItem value="kg">Kilogram</SelectItem>
          <SelectItem value="lb">Pound</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Volume</SelectLabel>
          <SelectItem value="l">Litre</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-56" invalid>
        <SelectValue placeholder="Required field" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Disabled" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
      </SelectContent>
    </Select>
  ),
};

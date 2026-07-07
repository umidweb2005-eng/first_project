import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";

import { SearchInput } from "./search-input";

const description = `
**Purpose** — Text input specialized for search: leading icon, optional clear
button, and built-in debouncing.

**Props** — \`onChange\` (each keystroke), \`onDebouncedChange\` (after
\`debounceMs\`), \`clearable\`.

**Accessibility** — Provide an \`aria-label\` (or visible label). The clear
button is a labeled, focusable button.

**Best practices** — Use \`onDebouncedChange\` to drive filtering/queries so you
don't fire on every keystroke.

**Common mistakes** — Filtering on \`onChange\` (no debounce); no accessible
name.
`;

const meta = {
  title: "Navigation/Search Input",
  component: SearchInput,
  tags: ["autodocs"],
  args: {
    "aria-label": "Search",
    placeholder: "Search…",
    onDebouncedChange: fn(),
  },
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (args) => <SearchInput {...args} className="w-72" /> };
export const Prefilled: Story = {
  render: (args) => <SearchInput {...args} defaultValue="pallet" className="w-72" />,
};

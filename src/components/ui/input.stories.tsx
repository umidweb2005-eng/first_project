import type { Meta, StoryObj } from "@storybook/react";
import { Mail, Search } from "lucide-react";

import { Input } from "./input";

const description = `
**Purpose** — Single-line text entry (text, email, password, number, search).

**Usage**
\`\`\`tsx
<Input placeholder="you@example.com" type="email" />
<Input invalid startAdornment={<Mail />} />
\`\`\`

**Props** — extends native \`<input>\`; adds \`invalid\`, \`startAdornment\`,
\`endAdornment\`, \`containerClassName\`.

**Accessibility** — Always pair with a \`<Label htmlFor>\` (or use the form
field wrappers). \`invalid\` sets \`aria-invalid\`; associate errors with
\`aria-describedby\`. Adornments are decorative and non-interactive by default.

**Best practices** — Use the connected \`TextField\` inside forms so labels,
descriptions and errors are wired automatically.

**Common mistakes** — Placeholder used as the only label; putting interactive
controls in a \`startAdornment\` (use \`endAdornment\` with a real button).
`;

const meta = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  args: { placeholder: "Enter text…" },
  argTypes: {
    invalid: { control: "boolean" },
    disabled: { control: "boolean" },
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search"],
    },
  },
  parameters: { docs: { description: { component: description } } },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithStartAdornment: Story = {
  args: { startAdornment: <Mail />, placeholder: "you@example.com" },
};

export const Search_: Story = {
  name: "With End Adornment",
  args: { endAdornment: <Search />, placeholder: "Search…" },
};

export const Invalid: Story = {
  args: { invalid: true, defaultValue: "not-an-email" },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Disabled" },
};

export const Password: Story = {
  args: { type: "password", defaultValue: "secret123" },
};

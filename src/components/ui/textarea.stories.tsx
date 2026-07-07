import type { Meta, StoryObj } from "@storybook/react";

import { Textarea } from "./textarea";

const description = `
**Purpose** — Multi-line text entry.

**Props** — extends native \`<textarea>\`; adds \`invalid\` and \`autoResize\`
(grows to fit content).

**Accessibility** — Pair with a \`<Label>\`; \`invalid\` sets \`aria-invalid\`.

**Best practices** — Enable \`autoResize\` for comment/notes fields; set a sane
\`rows\` default otherwise.

**Common mistakes** — Fixed tiny height that hides content; missing label.
`;

const meta = {
  title: "UI/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: { placeholder: "Write something…" },
  argTypes: {
    invalid: { control: "boolean" },
    disabled: { control: "boolean" },
    autoResize: { control: "boolean" },
  },
  parameters: { docs: { description: { component: description } } },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AutoResize: Story = { args: { autoResize: true } };
export const Invalid: Story = { args: { invalid: true, defaultValue: "…" } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "…" } };

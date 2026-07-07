import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { ArrowRight, Plus, Trash2 } from "lucide-react";

import { Button } from "./button";

/**
 * Rich component documentation (Part 2). Rendered in the Docs tab.
 */
const description = `
**Purpose** — The primary interactive control for triggering actions.

**Usage**
\`\`\`tsx
import { Button } from "@/components/ui/button";

<Button onClick={save}>Save</Button>
<Button variant="destructive" leftIcon={<Trash2 />}>Delete</Button>
<Button loading>Saving…</Button>
<Button asChild><Link href="/x">Go</Link></Button>
\`\`\`

**Variants** — \`default\`, \`secondary\`, \`outline\`, \`ghost\`, \`link\`,
\`destructive\`, \`success\`. **Sizes** — \`sm\`, \`default\`, \`lg\`, \`icon\`,
\`icon-sm\`.

**Accessibility** — Renders a native \`<button>\`; keyboard operable (Enter /
Space). \`loading\` sets \`aria-busy\` and disables interaction. Icon-only
buttons **must** provide an \`aria-label\`.

**Best practices** — One primary (\`default\`) button per view; use \`outline\`/
\`ghost\` for secondary actions; use \`destructive\` only for irreversible
actions and pair with a confirmation.

**Common mistakes** — Icon-only button with no label; using a Button for
navigation (use \`asChild\` + \`<Link>\`); multiple competing primary buttons.
`;

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Button",
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "outline",
        "ghost",
        "link",
        "destructive",
        "success",
      ],
    },
    size: {
      control: "select",
      options: ["sm", "default", "lg", "icon", "icon-sm"],
    },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
    asChild: { table: { disable: true } },
  },
  parameters: {
    docs: { description: { component: description } },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="default">Default</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="outline">Outline</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="link">Link</Button>
      <Button {...args} variant="destructive">Destructive</Button>
      <Button {...args} variant="success">Success</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="default">Default</Button>
      <Button {...args} size="lg">Large</Button>
      <Button {...args} size="icon" aria-label="Add">
        <Plus />
      </Button>
      <Button {...args} size="icon-sm" aria-label="Add">
        <Plus />
      </Button>
    </div>
  ),
};

export const WithIcons: Story = {
  args: { leftIcon: <Plus />, rightIcon: <ArrowRight /> },
};

export const Loading: Story = {
  args: { loading: true, children: "Saving…" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Destructive: Story = {
  args: { variant: "destructive", leftIcon: <Trash2 />, children: "Delete" },
};

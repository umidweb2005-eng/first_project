import type { Meta, StoryObj } from "@storybook/react";
import { PackageOpen, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "./empty-state";

const description = `
**Purpose** — Communicate that a list/section has no content, and guide the user
to a next action.

**Props** — \`icon\`, \`title\`, \`description\`, \`action\`, \`compact\`.

**Accessibility** — Icon is decorative; the title carries the message. Place the
primary action as a real \`Button\`.

**Best practices** — Explain *why* it's empty and offer a clear CTA; use
\`compact\` inside tables/cards.

**Common mistakes** — Dead-end empty states with no action; vague titles.
`;

const meta = {
  title: "Feedback/Empty State",
  component: EmptyState,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: PackageOpen,
    title: "No zones yet",
    description: "Create your first warehouse zone to get started.",
  },
};

export const WithAction: Story = {
  args: {
    icon: PackageOpen,
    title: "No zones yet",
    description: "Create your first warehouse zone to get started.",
    action: <Button leftIcon={<Plus />}>Add zone</Button>,
  },
};

export const Compact: Story = {
  args: { title: "No results", description: "Try adjusting your filters.", compact: true },
};

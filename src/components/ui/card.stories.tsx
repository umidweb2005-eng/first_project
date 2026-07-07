import type { Meta, StoryObj } from "@storybook/react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";
import { Button } from "./button";

const description = `
**Purpose** — A surface that groups related content and actions.

**Anatomy** — \`Card\` › \`CardHeader\` (\`CardTitle\`, \`CardDescription\`) ›
\`CardContent\` › \`CardFooter\`.

**Accessibility** — A card is a generic container; give the title a heading
level appropriate to the page outline when needed.

**Best practices** — Put primary actions in \`CardFooter\`; keep one topic per
card.

**Common mistakes** — Nesting interactive cards inside clickable cards; skipping
the header structure.
`;

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Warehouse zone</CardTitle>
        <CardDescription>Configuration for the receiving area.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Cards group related content. This body area holds arbitrary content.
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost">Cancel</Button>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  ),
};

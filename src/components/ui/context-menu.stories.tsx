import type { Meta, StoryObj } from "@storybook/react";
import { Copy, Pencil, Trash2 } from "lucide-react";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "./context-menu";

const description = `
**Purpose** — Right-click (or long-press) contextual actions for an element.
Built on Radix Context Menu.

**Accessibility** — Opens via the context-menu key / right-click; fully keyboard
navigable once open, with focus return on close.

**Best practices** — Mirror the most relevant row/item actions; keep it short.
Provide the same actions elsewhere too (context menus aren't discoverable).

**Common mistakes** — Hiding primary actions **only** in a context menu;
overly long menus.
`;

const meta = {
  title: "UI/Context Menu",
  component: ContextMenu,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-72 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent className="w-44">
        <ContextMenuItem>
          <Copy /> Copy
        </ContextMenuItem>
        <ContextMenuItem>
          <Pencil /> Rename
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem destructive>
          <Trash2 /> Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

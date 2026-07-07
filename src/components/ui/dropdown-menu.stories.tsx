import type { Meta, StoryObj } from "@storybook/react";
import { LogOut, Settings, User } from "lucide-react";

import { Button } from "./button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu";

const description = `
**Purpose** — A menu of actions triggered by a button. Built on Radix Dropdown
Menu.

**Accessibility** — Full keyboard support (Arrow keys, type-ahead, Esc), focus
trapping while open, and focus return to the trigger on close. The trigger
exposes \`aria-expanded\`/\`aria-haspopup\`.

**Best practices** — Group with \`DropdownMenuLabel\`/\`Separator\`; mark
irreversible actions with \`destructive\`.

**Common mistakes** — Putting form inputs inside a menu (use a Popover/Dialog);
icon-only trigger without a label.
`;

const meta = {
  title: "UI/Dropdown Menu",
  component: DropdownMenu,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        <DropdownMenuLabel>My account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <User /> Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings /> Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive>
          <LogOut /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

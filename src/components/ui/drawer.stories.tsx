import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "./button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";

const description = `
**Purpose** — An edge-anchored overlay panel for filters, detail views, and
mobile navigation. Built on Radix Dialog.

**Sides** — \`right\` (default), \`left\`, \`top\`, \`bottom\`.

**Accessibility** — Focus trapping, Esc/overlay close, and focus restoration —
same guarantees as Dialog. Provide a \`DrawerTitle\` (use \`sr-only\` if visually
hidden).

**Best practices** — Use \`left\` for navigation, \`right\` for contextual
detail/filters; keep the footer actions pinned.

**Common mistakes** — Missing title; putting the primary flow in a drawer when a
full page is warranted.
`;

const meta = {
  title: "UI/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

function DrawerExample({ side }: { side: "left" | "right" | "top" | "bottom" }) {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open {side} drawer</Button>
      </DrawerTrigger>
      <DrawerContent side={side}>
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Refine the current list.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <p className="text-sm text-muted-foreground">Filter controls go here.</p>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="ghost">Close</Button>
          </DrawerClose>
          <Button>Apply</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export const Right: Story = { render: () => <DrawerExample side="right" /> };
export const Left: Story = { render: () => <DrawerExample side="left" /> };
export const Bottom: Story = { render: () => <DrawerExample side="bottom" /> };

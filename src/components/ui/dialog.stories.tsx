import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "./button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";

const description = `
**Purpose** — A focus-trapping modal surface for focused tasks/confirmations.
Built on Radix Dialog.

**Anatomy** — \`Dialog\` › \`DialogTrigger\` › \`DialogContent\`
(\`DialogHeader\` › \`DialogTitle\`/\`DialogDescription\`, body, \`DialogFooter\`).

**Accessibility** — Focus is trapped within the dialog and restored to the
trigger on close; Esc and overlay click close it; \`DialogTitle\` provides the
accessible name. Always include a \`DialogTitle\` (visually hidden if needed).

**Best practices** — Keep dialogs short and single-purpose; prefer \`Modal\`
(prop-driven) or \`ConfirmationDialog\`/\`useConfirm\` for common cases.

**Common mistakes** — Missing \`DialogTitle\`; nesting long scrollable forms;
opening dialogs from dialogs.
`;

const meta = {
  title: "UI/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create warehouse zone</DialogTitle>
          <DialogDescription>
            Give the zone a name. You can configure it later.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Create</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "./button";
import { Modal } from "./modal";

const description = `
**Purpose** — A convenience, prop-driven wrapper over \`Dialog\` for the common
"controlled modal with title/description/footer" case.

**Props** — \`open\`, \`onOpenChange\`, \`title\`, \`description\`, \`footer\`,
\`size\` (\`sm\`–\`2xl\`), \`hideClose\`.

**Accessibility** — Inherits Dialog's focus trapping, Esc-to-close, and title
labeling.

**Best practices** — Use for straightforward modals; drop to composable
\`Dialog\` primitives for custom layouts.

**Common mistakes** — Forgetting to control \`open\`/\`onOpenChange\`; oversized
modals on mobile.
`;

/** Controlled wrapper so the story owns open state. */
function ModalDemo({ size }: { size?: React.ComponentProps<typeof Modal>["size"] }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        size={size}
        title="Edit zone"
        description="Update the zone configuration."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Save</Button>
          </>
        }
      >
        <p className="text-sm text-muted-foreground">
          Modal body content goes here.
        </p>
      </Modal>
    </>
  );
}

const meta = {
  title: "UI/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <ModalDemo /> };
export const Large: Story = { render: () => <ModalDemo size="lg" /> };

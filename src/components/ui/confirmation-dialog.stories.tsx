import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "./button";
import { ConfirmationDialog } from "./confirmation-dialog";

const description = `
**Purpose** — Ask the user to confirm a consequential action before proceeding.

**Props** — \`open\`, \`onOpenChange\`, \`title\`, \`description\`,
\`confirmLabel\`, \`cancelLabel\`, \`variant\` (\`default\`|\`destructive\`),
\`onConfirm\` (async-aware — shows loading).

**Accessibility** — Built on Dialog: focus trapping, Esc to cancel, title as the
accessible name. The destructive variant is visually distinct.

**Best practices** — For one-off imperative confirms, prefer the \`useConfirm()\`
hook. Always describe the consequence ("This cannot be undone").

**Common mistakes** — Confirming reversible/no-risk actions (adds friction);
vague titles like "Are you sure?".
`;

const meta = {
  title: "UI/Confirmation Dialog",
  component: ConfirmationDialog,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof ConfirmationDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo({ variant }: { variant?: "default" | "destructive" }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant={variant === "destructive" ? "destructive" : "default"} onClick={() => setOpen(true)}>
        {variant === "destructive" ? "Delete zone" : "Confirm action"}
      </Button>
      <ConfirmationDialog
        open={open}
        onOpenChange={setOpen}
        variant={variant}
        title={variant === "destructive" ? "Delete this zone?" : "Proceed?"}
        description={
          variant === "destructive"
            ? "This permanently removes the zone and cannot be undone."
            : "Please confirm you want to continue."
        }
        confirmLabel={variant === "destructive" ? "Delete" : "Confirm"}
        onConfirm={() => {}}
      />
    </>
  );
}

export const Default: Story = { render: () => <Demo /> };
export const Destructive: Story = { render: () => <Demo variant="destructive" /> };

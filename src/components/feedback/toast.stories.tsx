import type { Meta, StoryObj } from "@storybook/react";
import { Toaster } from "sonner";

import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

/**
 * Toast is provided globally by `ToastProvider` (Sonner) and fired imperatively
 * via the `toast` helper. This story mounts a local `Toaster` so the buttons
 * demonstrate each semantic variant.
 */
const description = `
**Purpose** — Transient, non-blocking feedback for the result of an action.

**API** — \`toast(msg)\`, \`toast.success\`, \`toast.error\`, \`toast.warning\`,
\`toast.info\`, \`toast.loading\`, \`toast.promise\`.

**Accessibility** — Sonner renders an \`aria-live\` region and is keyboard
dismissible. Keep messages short; don't put essential actions only in a toast.

**Best practices** — Use for confirmations and recoverable errors; use \`Alert\`
for persistent messages.

**Common mistakes** — Long/critical content in a toast; firing many at once.
`;

const meta = {
  title: "Feedback/Toast",
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster richColors closeButton />
      </>
    ),
  ],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast("Saved as draft")}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Zone created")}>
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error("Could not save", { description: "Please retry." })}
      >
        Error
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Low stock")}>
        Warning
      </Button>
      <Button variant="outline" onClick={() => toast.info("Sync in progress")}>
        Info
      </Button>
    </div>
  ),
};

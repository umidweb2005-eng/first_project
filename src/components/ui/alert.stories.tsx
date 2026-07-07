import type { Meta, StoryObj } from "@storybook/react";

import { Alert, AlertDescription, AlertTitle } from "./alert";

const description = `
**Purpose** — Inline, persistent contextual message (not transient — use Toast
for that).

**Variants** — \`default\`, \`info\`, \`success\`, \`warning\`, \`danger\`. An
icon is chosen automatically; pass \`icon={false}\` to hide or a custom icon.

**Accessibility** — Renders \`role="alert"\`. For messages that appear after an
action, ensure the alert mounts into the DOM so screen readers announce it.

**Best practices** — Keep the title short; put the resolution in the
description.

**Common mistakes** — Using an Alert for transient success (use Toast); color
without an icon/text.
`;

const meta = {
  title: "UI/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <div className="flex w-[28rem] max-w-full flex-col gap-3">
      {(["default", "info", "success", "warning", "danger"] as const).map((v) => (
        <Alert key={v} variant={v}>
          <AlertTitle className="capitalize">{v} alert</AlertTitle>
          <AlertDescription>
            This is a {v} message with a short, actionable description.
          </AlertDescription>
        </Alert>
      ))}
    </div>
  ),
};

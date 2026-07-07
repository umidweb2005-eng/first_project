import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";

import { ErrorState } from "./error-state";

const description = `
**Purpose** — Communicate a failure for a section and offer recovery (retry).

**Props** — \`title\`, \`description\`, \`onRetry\`, \`retryLabel\`, \`compact\`.

**Accessibility** — Rendered with \`role="alert"\` so it's announced. The retry
control is a real, focusable button.

**Best practices** — Say what failed in plain language and provide a retry;
avoid exposing raw stack traces to end users.

**Common mistakes** — Generic "Error" with no recovery path; leaking technical
details.
`;

const meta = {
  title: "Feedback/Error State",
  component: ErrorState,
  tags: ["autodocs"],
  args: { onRetry: fn() },
  parameters: { docs: { description: { component: description } } },
} satisfies Meta<typeof ErrorState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutRetry: Story = { args: { onRetry: undefined } };
export const Compact: Story = { args: { compact: true } };

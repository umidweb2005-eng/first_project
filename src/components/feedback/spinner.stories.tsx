import type { Meta, StoryObj } from "@storybook/react";

import { LoadingOverlay, Spinner } from "./spinner";

const description = `
**Purpose** — Indeterminate loading indicator. \`LoadingOverlay\` centers a
spinner in a region (Suspense/loading fallback).

**Sizes** — \`xs\`, \`sm\`, \`md\`, \`lg\`, \`xl\`.

**Accessibility** — Wrapped in \`role="status"\` with an \`aria-live\` region
and an \`sr-only\` label so screen readers announce loading. Provide a
meaningful \`label\`.

**Best practices** — Use skeletons for content-shaped loading; use a spinner for
short, indeterminate waits and button loading states.

**Common mistakes** — No accessible label; spinner for long loads where a
skeleton communicates layout better.
`;

const meta = {
  title: "Feedback/Loading",
  component: Spinner,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Spinner key={size} size={size} />
      ))}
    </div>
  ),
};

export const Overlay: Story = {
  render: () => (
    <div className="w-80 rounded-lg border">
      <LoadingOverlay label="Loading data" />
    </div>
  ),
};

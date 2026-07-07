import type { Meta, StoryObj } from "@storybook/react";

import { Skeleton, SkeletonCard, SkeletonText } from "./skeleton";

const description = `
**Purpose** — Content-shaped placeholder shown while data loads, reducing layout
shift.

**Variants** — \`Skeleton\` (single block), \`SkeletonText\` (lines),
\`SkeletonCard\` (card shape).

**Accessibility** — Purely decorative (\`aria-hidden\`); pair the loading region
with an \`aria-busy\`/\`role="status"\` container so assistive tech is informed.

**Best practices** — Match the skeleton's shape to the real content; avoid
skeletons for very fast loads.

**Common mistakes** — Skeletons that don't resemble the final layout; leaving
them announced to screen readers.
`;

const meta = {
  title: "Feedback/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Block: Story = { render: () => <Skeleton className="h-8 w-48" /> };
export const Text: Story = { render: () => <SkeletonText className="w-80" lines={4} /> };
export const CardShape: Story = { render: () => <SkeletonCard className="w-80" /> };

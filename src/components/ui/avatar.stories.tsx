import type { Meta, StoryObj } from "@storybook/react";

import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

const description = `
**Purpose** — Represent a user or entity with an image, with a text fallback.

**Sizes** — \`xs\`, \`sm\`, \`md\`, \`lg\`, \`xl\`.

**Accessibility** — Provide meaningful \`alt\` on \`AvatarImage\`. The
\`AvatarFallback\` (initials) shows while the image loads or on error.

**Best practices** — Always supply a fallback with initials; keep alt text to
the person's name.

**Common mistakes** — No fallback (blank circle on load failure); decorative
alt like "avatar".
`;

const meta = {
  title: "UI/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithImage: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="https://i.pravatar.cc/80" alt="Jordan Rivera" />
      <AvatarFallback>JR</AvatarFallback>
    </Avatar>
  ),
};

export const Fallback: Story = {
  render: () => (
    <Avatar>
      <AvatarFallback>JR</AvatarFallback>
    </Avatar>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-3">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback>JR</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
};

import type { Meta, StoryObj } from "@storybook/react";

import { Breadcrumbs } from "./breadcrumb";

const description = `
**Purpose** — Show the user's location in the navigation hierarchy and provide
quick upward navigation.

**Usage** — Pass an ordered \`segments\` array; the last segment is rendered as
the current page (non-link).

**Accessibility** — Wrapped in \`<nav aria-label="Breadcrumb">\`; the current
page uses \`aria-current="page"\`; separators are \`aria-hidden\`.

**Best practices** — Mirror the route hierarchy; keep labels concise.

**Common mistakes** — Linking the current page; too many levels on mobile.
`;

const meta = {
  title: "Navigation/Breadcrumb",
  component: Breadcrumbs,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "padded" },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    segments: [
      { label: "Home", href: "/" },
      { label: "Settings", href: "/settings" },
      { label: "General" },
    ],
  },
};

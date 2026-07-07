import type { Meta, StoryObj } from "@storybook/react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

const description = `
**Purpose** — Switch between related panels in the same context. Built on Radix
Tabs.

**Variants** — \`TabsList\` supports \`pill\` (default) and \`underline\`.

**Accessibility** — Full \`tablist\`/\`tab\`/\`tabpanel\` semantics; Arrow keys
move between tabs, and the active tab's panel is linked via \`aria-controls\`.

**Best practices** — Keep tab labels short; don't hide critical actions behind
inactive tabs.

**Common mistakes** — Using tabs for sequential steps (use a wizard/stepper);
too many tabs on mobile.
`;

const meta = {
  title: "UI/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="details" className="w-[26rem]">
      <TabsList>
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="details">Details panel content.</TabsContent>
      <TabsContent value="activity">Activity panel content.</TabsContent>
      <TabsContent value="settings">Settings panel content.</TabsContent>
    </Tabs>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Tabs defaultValue="a" className="w-[26rem]">
      <TabsList>
        <TabsTrigger value="a">Enabled</TabsTrigger>
        <TabsTrigger value="b" disabled>
          Disabled
        </TabsTrigger>
      </TabsList>
      <TabsContent value="a">Content A</TabsContent>
    </Tabs>
  ),
};

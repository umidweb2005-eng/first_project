import type { Meta, StoryObj } from "@storybook/react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";

const description = `
**Purpose** — Progressively disclose sections of content. Built on Radix
Accordion.

**Modes** — \`type="single"\` (one open) or \`type="multiple"\`.

**Accessibility** — Triggers are buttons with \`aria-expanded\`; content is
linked via \`aria-controls\`. Keyboard: Enter/Space toggles, Arrow keys move.

**Best practices** — Use for FAQs and long settings pages; keep trigger labels
descriptive.

**Common mistakes** — Hiding essential content by default; nesting deeply.
`;

const meta = {
  title: "UI/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  render: () => (
    <Accordion type="single" collapsible className="w-[28rem]">
      {[1, 2, 3].map((n) => (
        <AccordionItem key={n} value={`item-${n}`}>
          <AccordionTrigger>Section {n}</AccordionTrigger>
          <AccordionContent>
            Content for section {n}. Only one section is open at a time.
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};

export const Multiple: Story = {
  render: () => (
    <Accordion type="multiple" className="w-[28rem]">
      <AccordionItem value="a">
        <AccordionTrigger>First</AccordionTrigger>
        <AccordionContent>Multiple sections can be open.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Second</AccordionTrigger>
        <AccordionContent>Independent open state.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

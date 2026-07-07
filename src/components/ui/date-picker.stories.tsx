import type { Meta, StoryObj } from "@storybook/react";

import { DatePicker, DateRangePicker } from "./date-picker";

const description = `
**Purpose** — Select a single date (\`DatePicker\`) or a range
(\`DateRangePicker\`). Built from Popover + Calendar (react-day-picker).

**Props** — \`value\`/\`defaultValue\`, \`onChange\`, \`placeholder\`,
\`dateFormat\`, \`fromDate\`/\`toDate\`, \`invalid\`, \`disabled\`.

**Accessibility** — The calendar grid is fully keyboard navigable (Arrow keys,
Page Up/Down); the trigger reflects the selected value as its label.

**Best practices** — Constrain selectable dates with \`fromDate\`/\`toDate\` when
relevant; show the format in a helper text.

**Common mistakes** — Free-text date parsing (use the picker); ambiguous formats
across locales.
`;

const meta = {
  title: "UI/Date Picker",
  component: DatePicker,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "centered" },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = { render: () => <DatePicker className="w-64" /> };
export const Range: Story = { render: () => <DateRangePicker className="w-72" /> };
export const Invalid: Story = { render: () => <DatePicker invalid className="w-64" /> };
export const Disabled: Story = { render: () => <DatePicker disabled className="w-64" /> };

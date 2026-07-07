import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Pagination } from "./pagination";

const description = `
**Purpose** — Navigate large result sets page-by-page, with an optional
page-size selector and result summary.

**Props** — \`page\`, \`pageSize\`, \`total\`, \`onPageChange\`,
\`onPageSizeChange\`, \`showSummary\`, \`showPageSize\`.

**Accessibility** — Rendered as a \`<nav aria-label="Pagination">\`; the current
page uses \`aria-current="page"\`; all controls are labeled buttons; disabled
first/prev/next/last reflect boundaries.

**Best practices** — Keep page-size options small (10–100); show the "x–y of z"
summary for context.

**Common mistakes** — Numbering from 0 (this component is 1-based); losing the
current page on filter change.
`;

const meta = {
  title: "Navigation/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } }, layout: "padded" },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

function PaginationDemo({ total }: { total: number }) {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  return (
    <Pagination
      page={page}
      pageSize={pageSize}
      total={total}
      onPageChange={setPage}
      onPageSizeChange={(s) => {
        setPageSize(s);
        setPage(1);
      }}
    />
  );
}

export const Default: Story = { render: () => <PaginationDemo total={438} /> };
export const FewPages: Story = { render: () => <PaginationDemo total={45} /> };

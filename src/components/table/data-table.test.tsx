import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "./data-table";

type Row = { id: string; name: string; qty: number };

const data: Row[] = [
  { id: "1", name: "Apple", qty: 10 },
  { id: "2", name: "Banana", qty: 20 },
  { id: "3", name: "Cherry", qty: 30 },
];

const columns: ColumnDef<Row>[] = [
  { accessorKey: "name", header: "Name", meta: { label: "Name" } },
  { accessorKey: "qty", header: "Qty", meta: { label: "Qty" } },
];

describe("DataTable", () => {
  it("renders headers and rows", () => {
    render(<DataTable columns={columns} data={data} />);
    expect(screen.getByRole("columnheader", { name: "Name" })).toBeInTheDocument();
    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.getByText("Banana")).toBeInTheDocument();
    expect(screen.getByText("Cherry")).toBeInTheDocument();
  });

  it("filters rows via the search box", async () => {
    const user = userEvent.setup();
    render(
      <DataTable columns={columns} data={data} searchPlaceholder="Search items" />
    );
    await user.type(screen.getByPlaceholderText(/search items/i), "Banana");
    expect(screen.getByText("Banana")).toBeInTheDocument();
    expect(screen.queryByText("Apple")).not.toBeInTheDocument();
    expect(screen.queryByText("Cherry")).not.toBeInTheDocument();
  });

  it("shows the empty state when there is no data", () => {
    render(<DataTable columns={columns} data={[]} />);
    expect(screen.getByText(/no results/i)).toBeInTheDocument();
  });

  it("renders selection checkboxes when row selection is enabled", () => {
    render(<DataTable columns={columns} data={data} enableRowSelection />);
    expect(screen.getByLabelText("Select all rows")).toBeInTheDocument();
    expect(screen.getAllByLabelText("Select row")).toHaveLength(3);
  });

  it("renders skeleton (no rows) while loading", () => {
    render(<DataTable columns={columns} data={[]} isLoading />);
    expect(screen.queryByText(/no results/i)).not.toBeInTheDocument();
  });
});

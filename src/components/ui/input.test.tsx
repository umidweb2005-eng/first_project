import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Input } from "./input";

describe("Input", () => {
  it("accepts user typing", async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Name" />);
    const input = screen.getByRole("textbox", { name: "Name" });
    await user.type(input, "Pallet A");
    expect(input).toHaveValue("Pallet A");
  });

  it("reflects the invalid state via aria-invalid", () => {
    render(<Input aria-label="Email" invalid />);
    expect(screen.getByRole("textbox", { name: "Email" })).toHaveAttribute(
      "aria-invalid",
      "true"
    );
  });

  it("does not set aria-invalid when valid", () => {
    render(<Input aria-label="Email" />);
    expect(screen.getByRole("textbox", { name: "Email" })).not.toHaveAttribute(
      "aria-invalid"
    );
  });

  it("can be disabled", () => {
    render(<Input aria-label="Locked" disabled />);
    expect(screen.getByRole("textbox", { name: "Locked" })).toBeDisabled();
  });

  it("renders adornments alongside the field", () => {
    render(
      <Input
        aria-label="Search"
        startAdornment={<span data-testid="icon" />}
      />
    );
    expect(screen.getByTestId("icon")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Search" })).toBeInTheDocument();
  });
});

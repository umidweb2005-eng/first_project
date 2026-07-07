import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";

function Example() {
  return (
    <Drawer>
      <DrawerTrigger>Open filters</DrawerTrigger>
      <DrawerContent side="right">
        <DrawerTitle>Filters</DrawerTitle>
        <DrawerDescription>Refine the list.</DrawerDescription>
        <DrawerBody>Body</DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}

describe("Drawer", () => {
  it("is closed initially", () => {
    render(<Example />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens when the trigger is activated", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("button", { name: /open filters/i }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Filters")).toBeVisible();
  });

  it("closes on Escape", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("button", { name: /open filters/i }));
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

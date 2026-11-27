import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "../Checkbox";

describe("Checkbox", () => {
  it("toggles when the label is clicked", async () => {
    const onChange = vi.fn();
    render(<Checkbox label="Agree" onChange={onChange} />);
    const label = screen.getByText("Agree");
    await userEvent.click(label);
    expect(onChange).toHaveBeenCalled();
  });

  it("is keyboard accessible via Space", async () => {
    const onChange = vi.fn();
    render(<Checkbox label="Agree" onChange={onChange} />);
    const cb = screen.getByRole("checkbox");
    cb.focus();
    await userEvent.keyboard(" ");
    expect(onChange).toHaveBeenCalled();
  });

  it("respects controlled checked prop", () => {
    render(<Checkbox label="Agree" checked readOnly />);
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("shows error text", () => {
    render(<Checkbox label="Agree" error="Required" />);
    expect(screen.getByText("Required")).toBeInTheDocument();
  });
});
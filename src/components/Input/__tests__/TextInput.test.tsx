import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TextInput } from "../TextInput";

describe("TextInput", () => {
  it("renders with label association", () => {
    render(<TextInput label="Email" />);
    const input = screen.getByLabelText("Email");
    expect(input).toBeInTheDocument();
    expect(input.tagName).toBe("INPUT");
  });

  it("calls onChange when typing", async () => {
    const onChange = vi.fn();
    render(<TextInput label="Email" onChange={onChange} />);
    await userEvent.type(screen.getByLabelText("Email"), "abc");
    expect(onChange).toHaveBeenCalled();
  });

  it("shows error message and sets aria-invalid", () => {
    render(<TextInput label="Email" error="Required field" />);
    expect(screen.getByText("Required field")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "true"
    );
  });

  it("is disabled when disabled prop set", () => {
    render(<TextInput label="Email" disabled />);
    expect(screen.getByLabelText("Email")).toBeDisabled();
  });
});
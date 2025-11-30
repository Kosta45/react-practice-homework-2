import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";
import ModalClose from "../../../src/components/Modal/ModalClose/ModalClose";

describe("ModalClose component", () => {
  test("render wothout bags", () => {
    render(<ModalClose onClick={() => {}} />);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  test("do onClick", async () => {
    const mockFn = vi.fn();
    render(<ModalClose onClick={mockFn} />);
    const button = screen.getByRole("button");
    await userEvent.click(button);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";
import ModalCard from "../../components/Card/ModalCard/ModalCard.jsx";

describe("ModalCard component", () => {
  const defaultProps = {
    onClose: vi.fn(),
    handleFirstClick: vi.fn(),
    handleSecondClick: vi.fn(),
    productName: "Test Product",
    productAction: "add",
  };

  test("Footer button Yes do handleFirstClick", async () => {
    render(<ModalCard {...defaultProps} />);
    const yesButton = screen.getByText("Yes");
    await userEvent.click(yesButton);
    expect(defaultProps.handleFirstClick).toHaveBeenCalledTimes(1);
  });

  test("Footer button No, cancel. do handleSecondClick", async () => {
    render(<ModalCard {...defaultProps} />);
    const noButton = screen.getByText("No, cancel.");
    await userEvent.click(noButton);
    expect(defaultProps.handleSecondClick).toHaveBeenCalledTimes(1);
  });
});

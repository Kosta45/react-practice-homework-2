import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";
import ModalSuccessPurchase from "../../components/ModalSuccessPurchase/ModalSuccessPurchase";

describe("ModalSuccessPurchase component", () => {
  const defaultProps = {
    onClose: vi.fn(),
  };

  test("render title", () => {
    render(<ModalSuccessPurchase {...defaultProps} />);
    expect(screen.getByText("Thank you for the purchase!")).toBeInTheDocument();
  });

  test("button do onClose", async () => {
    render(<ModalSuccessPurchase {...defaultProps} />);
    const closeButton = screen.getByRole("button");
    await userEvent.click(closeButton);
    expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
  });

  test("renders correctly and matches snapshot", () => {
    const { asFragment } = render(<ModalSuccessPurchase {...defaultProps} />);
    expect(asFragment()).toMatchSnapshot();
  });
});

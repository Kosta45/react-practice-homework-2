import { render, screen, fireEvent } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";
import Button from "../../components/Button/Button";

describe("Button component", () => {
  const defaultProps = {
    type: "button",
    classNames: "test-button",
    onClick: vi.fn(),
    children: "Click me",
  };

  test("Render with children", () => {
    render(<Button>Buy</Button>);
    expect(screen.getByText("Buy")).toBeInTheDocument();
  });

  test("onClick work", () => {
    const mockFn = vi.fn();
    render(<Button onClick={mockFn}>Click me</Button>);

    fireEvent.click(screen.getByRole("button"));

    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  test("get type in props", () => {
    render(<Button type="submit">Send</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  test("get className in props", () => {
    render(<Button classNames="btn-primary">Click</Button>);
    expect(screen.getByRole("button")).toHaveClass("btn-primary");
  });

  test("get restProps in props", () => {
    render(<Button data-id="55">Test</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("data-id", "55");
  });

  test("renders correctly and matches snapshot", () => {
    const { asFragment } = render(<Button {...defaultProps} />);
    expect(asFragment()).toMatchSnapshot();
  });
});

import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import Modal from "../../components/Modal/Modal";

describe("Modal component", () => {
  test("Render children", () => {
    render(
      <Modal>
        <p>Test content</p>
      </Modal>
    );
    expect(screen.getByText("Test content")).toBeInTheDocument();
  });
});

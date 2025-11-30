import { render } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import Header from "../../layout/Header/Header.jsx";

describe("Header snapshot", () => {
  test("рендерит children и совпадает со snapshot", () => {
    const { asFragment } = render(
      <Header>
        <h1>My Shop</h1>
      </Header>
    );

    expect(asFragment()).toMatchSnapshot();
  });
});

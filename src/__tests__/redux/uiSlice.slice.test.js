import { expect } from "vitest";
import reducer, {
  handleCardModal,
  closeCardModal,
  handleBasketModal,
  closeBasketModal,
} from "../../store/slices/uiSlice.slice";

describe("dataProducts.slice reducer", () => {
  const initialState = {
    isModalCardOpen: false,
    isModalBasketOpen: false,
    selectedBasketCard: null,
  };

  test("isModalCardOpen has to become false to close", () => {
    const prev = { ...initialState, isModalCardOpen: true };
    const next = reducer(prev, closeCardModal());
    expect(next.isModalCardOpen).toBe(false);
  });
  test("isMoalBasketOpen has to become false to close", () => {
    const prev = { ...initialState, isModalBasketOpen: true };
    const next = reducer(prev, closeBasketModal());
    expect(next.isModalBasketOpen).toBe(false);
  });

  test("handleCardModal toggles isModalCardOpen from false → true", () => {
    const prev = { ...initialState, isModalCardOpen: false };
    const next = reducer(prev, handleCardModal(123));
    expect(next.isModalCardOpen).toBe(true);
  });

  test("handleCardModal toggles isModalCardOpen from true → false", () => {
    const prev = { ...initialState, isModalCardOpen: true };
    const next = reducer(prev, handleCardModal(123));
    expect(next.isModalCardOpen).toBe(false);
  });

  test("handleCardModal sets selectedBasketCard to payload", () => {
    const prev = { ...initialState };
    const next = reducer(prev, handleCardModal(777));
    expect(next.selectedBasketCard).toBe(777);
  });

  test("handleBasketModal toggles isModalBasketOpen (false → true)", () => {
    const prev = { ...initialState, isModalBasketOpen: false };
    const next = reducer(prev, handleBasketModal(555));
    expect(next.isModalBasketOpen).toBe(true);
  });

  test("handleBasketModal toggles isModalBasketOpen (true → false)", () => {
    const prev = { ...initialState, isModalBasketOpen: true };
    const next = reducer(prev, handleBasketModal(555));
    expect(next.isModalBasketOpen).toBe(false);
  });

  test("handleBasketModal sets selectedBasketCard to payload", () => {
    const prev = { ...initialState };
    const next = reducer(prev, handleBasketModal(444));
    expect(next.selectedBasketCard).toBe(444);
  });
});

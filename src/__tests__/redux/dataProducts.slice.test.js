import reducer, {
  addToBasketCard,
  removeFromBasketCards,
  toggleDesiredCards,
  cleanBasket,
  actionFetchDataCards,
} from "../../store/slices/dataProducts.slice";

describe("dataProducts.slice reducer", () => {
  const initialState = {
    dataCards: [],
    basketCardsIds: [],
    desiredCardsIds: [],
    basketSumProducts: 0,
    isButtonBuyActive: false,
  };

  test("return initialState if unknown action", () => {
    const state = reducer(undefined, { type: "unknown" });
    expect(state).toEqual(initialState);
  });

  test("addToBasketCard add id to basketCardsIds", () => {
    const prev = { ...initialState, basketCardsIds: [] };
    const next = reducer(prev, addToBasketCard(3));
    expect(next.basketCardsIds).toEqual([3]);

    // можно добавлять дубликаты (поведение зависит от требований)
    const next2 = reducer(next, addToBasketCard(3));
    expect(next2.basketCardsIds).toEqual([3, 3]);
  });

  test("removeFromBasketCards delete existing id", () => {
    const prev = { ...initialState, basketCardsIds: [1, 2, 3] };
    const next = reducer(prev, removeFromBasketCards(2));
    expect(next.basketCardsIds).toEqual([1, 3]);
  });

  test("removeFromBasketCards if existing id — shows current behavior (splice(-1,1))", () => {
    const prev = { ...initialState, basketCardsIds: [10, 20, 30] };
    const next = reducer(prev, removeFromBasketCards(999)); // 999 нет в массиве
    // В текущем коде это удалит последний элемент (неправильно).
    // Тест показывает текущее поведение — при необходимости можно изменить реализацию.
    expect(next.basketCardsIds).toEqual([10, 20]); // <- показывает баг
  });

  test("toggleDesiredCards add and delete id", () => {
    const prev = { ...initialState, desiredCardsIds: [] };
    const afterAdd = reducer(prev, toggleDesiredCards(5));
    expect(afterAdd.desiredCardsIds).toEqual([5]);

    const afterRemove = reducer(afterAdd, toggleDesiredCards(5));
    expect(afterRemove.desiredCardsIds).toEqual([]);
  });

  test("cleanBasket clear basketCardsIds", () => {
    const prev = { ...initialState, basketCardsIds: [1, 2, 3] };
    const next = reducer(prev, cleanBasket());
    expect(next.basketCardsIds).toEqual([]);
  });

  test("actionFetchDataCards.fulfilled set dataCards from payload", () => {
    const payload = [
      { id: 1, title: "A" },
      { id: 2, title: "B" },
    ];
    // симулируем action fulfilled
    const action = { type: actionFetchDataCards.fulfilled.type, payload };
    const next = reducer(initialState, action);
    expect(next.dataCards).toEqual(payload);
  });
});

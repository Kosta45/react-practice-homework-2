import { createSelector } from "@reduxjs/toolkit";

export const selectorDataCards = (store) => store.dataProducts.dataCards;
export const selectorBasketIds = (store) => store.dataProducts.basketCardsIds;
export const selectorDesiredIds = (store) => store.dataProducts.desiredCardsIds;

export const selectorIsModalOpen = (store) => store.ui.isModalCardOpen;
export const selectorIsModalBasketOpen = (store) => store.ui.isModalBasketOpen;
export const selectorSelectedCard = (store) => store.ui.selectedBasketCard;

export const selectorUser = (store) => store.userData;
export const selectorIsUserComplete = (store) => {
  const user = store.userData;
  return Object.values(user).every((value) => value !== "");
};

export const selectorDesiredCards = createSelector(
  [selectorDataCards, selectorDesiredIds],
  (products, desiredIds) =>
    products.filter((product) => desiredIds.includes(product.id))
);

export const selectorBasketCards = createSelector(
  [selectorDataCards, selectorBasketIds],
  (products, basketIds) =>
    basketIds.map((id) => products.find((product) => product.id === id))
);

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  dataCards: [],
  basketCardsIds: [],
  desiredCardsIds: [],
  basketSumProducts: 0,
  isButtonBuyActive: false,
};

export const actionFetchDataCards = createAsyncThunk(
  "basket/fetchDataCards",
  async () => {
    const response = await fetch("/products/product.json");
    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const data = await response.json();
    return data;
  }
);

const dataProductsSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    addToBasketCard: (state, action) => {
      const id = action.payload;
      state.basketCardsIds.push(id);
    },
    removeFromBasketCards: (state, action) => {
      const id = action.payload;
      const index = state.basketCardsIds.indexOf(id);

      state.basketCardsIds.splice(index, 1);
    },
    toggleDesiredCards: (state, action) => {
      const id = action.payload;

      if (!state.desiredCardsIds.includes(id)) {
        state.desiredCardsIds.push(id);
      } else {
        state.desiredCardsIds = state.desiredCardsIds.filter(
          (cardId) => cardId !== id
        );
      }
    },
    cleanBasket: (state) => {
      state.basketCardsIds = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(actionFetchDataCards.fulfilled, (state, { payload }) => {
      state.dataCards = payload;
    });
  },
});

export const {
  addToBasketCard,
  removeFromBasketCards,
  toggleDesiredCards,
  cleanBasket,
} = dataProductsSlice.actions;

export default dataProductsSlice.reducer;

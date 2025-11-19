import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isModalCardOpen: false,
  isModalBasketOpen: false,
  selectedBasketCard: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    handleCardModal: (state, action) => {
      state.isModalCardOpen = !state.isModalCardOpen;
      state.selectedBasketCard = action.payload;
    },
    closeCardModal: (state) => {
      state.isModalCardOpen = false;
    },
    handleBasketModal: (state, action) => {
      state.isModalBasketOpen = !state.isModalBasketOpen;
      state.selectedBasketCard = action.payload;
    },
    closeBasketModal: (state) => {
      state.isModalBasketOpen = false;
    },
  },
});

export const {
  handleCardModal,
  closeCardModal,
  handleBasketModal,
  closeBasketModal,
} = uiSlice.actions;

export default uiSlice.reducer;

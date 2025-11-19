import { configureStore } from "@reduxjs/toolkit";
import dataProductsReducer from "./slices/dataProducts.slice";
import uiSliceReducer from "./slices/uiSlice.slice";

export default configureStore({
  reducer: {
    dataProducts: dataProductsReducer,
    ui: uiSliceReducer,
  },
});

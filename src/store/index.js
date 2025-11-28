import { configureStore } from "@reduxjs/toolkit";
import dataProductsReducer from "./slices/dataProducts.slice";
import uiSliceReducer from "./slices/uiSlice.slice";
import userDataReducer from "./slices/userData.slice";

export default configureStore({
  reducer: {
    dataProducts: dataProductsReducer,
    ui: uiSliceReducer,
    userData: userDataReducer,
  },
});

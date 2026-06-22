import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./fetures/ShoppingCart/cartSlice";
import productReducer from "./fetures/ShoppingCart/productSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
  },
});

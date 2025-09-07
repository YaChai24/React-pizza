import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getCartFromLS } from "../../utils/getCartFromLS";
import { calcTotalPrice } from "../../utils/calcTotalPrice";
import { CartProducts, CartSliceState } from "./types";


const initialState: CartSliceState = getCartFromLS();

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    addProduct(state, action: PayloadAction<CartProducts>) {
      const findProduct = state.items.find(
        (obj) => obj.id === action.payload.id
      );

      if (findProduct) {
        findProduct.count++;
      } else {
        state.items.push({
          ...action.payload,
          count: 1,
        });
      }

      // После изменения количества — пересчитываем общую сумму
      state.totalPrice = calcTotalPrice(state.items);
    },

    minusItem(state, action: PayloadAction<string>) {
      const findProduct = state.items.find((obj) => obj.id === action.payload);

      if (findProduct && findProduct.count > 0) {
        findProduct.count--;
      }

      // После изменения количества — пересчитываем общую сумму
      state.totalPrice = state.items.reduce((sum, obj) => {
        return obj.price * obj.count + sum;
      }, 0);
    },

    removeProduct(state, action: PayloadAction<string>) {
      state.items = state.items.filter((obj) => obj.id === action.payload);
    },

    clearProducts(state) {
      state.items = [];
      state.totalPrice = 0;
    },
  },
});



export const { addProduct, minusItem, removeProduct, clearProducts } =
  cartSlice.actions;

export default cartSlice.reducer;

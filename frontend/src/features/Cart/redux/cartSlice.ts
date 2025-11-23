// src/features/Cart/redux/cartSlice.ts
// Redux slice para manejar el estado del carrito de compras
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../../Products/types/Product";

export interface CartItem {
  product: Product;
  quantity: number;
}

// Definir el estado del carrito (lista de items)
interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};
// Crear el slice del carrito con reducers
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    //reducer para agregar un producto al carrito
    //si el producto ya existe, incrementa la cantidad
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        (item) => item.product.id === action.payload.id
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ product: action.payload, quantity: 1 });
      }
    },
    //reducer para eliminar un producto del carrito
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item) => item.product.id !== action.payload
      );
    },
    //reducer para actualizar la cantidad de un producto en el carrito
    updateQuantity: (
      state,
      action: PayloadAction<{ productId: number; quantity: number }>
    ) => {
      const item = state.items.find(
        (item) => item.product.id === action.payload.productId
      );
      if (item) {
        if (action.payload.quantity <= 0) {
          state.items = state.items.filter(
            (item) => item.product.id !== action.payload.productId
          );
        } else {
          item.quantity = action.payload.quantity;
        }
      }
    },
    //reducer para limpiar el carrito
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;

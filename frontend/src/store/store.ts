// src/store/store.ts
// Configuración del store principal de Redux
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/Auth/redux/authSlice";
import cartReducer from "../features/Cart/redux/cartSlice";

//reducers combinados
export const store = configureStore({
  reducer: {
    //authReducer maneja el estado de autenticación
    auth: authReducer,
    //cartReducer maneja el estado del carrito de compras
    cart: cartReducer,
  },
});

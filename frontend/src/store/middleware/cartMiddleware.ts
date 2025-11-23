// src/store/middleware/cartMiddleware.ts
// Middleware para controlar acciones de carrito según autenticación
import { Middleware } from "@reduxjs/toolkit";
import { RootState } from "../types";

// Middleware que verifica si el usuario está autenticado
export const cartMiddleware: Middleware<object, RootState> =
  (store) => (next) => (action) => {
    // Verificar si la acción es addToCart y el usuario no está autenticado
    if (action.type === "cart/addToCart") {
      const state = store.getState();
      if (!state.auth.isAuthenticated) {
        console.warn("User must be authenticated to add items to cart");
        return; // No ejecutar la acción
      }
    }
    //si pasa la verificación, continuar con la acción
    return next(action);
  };

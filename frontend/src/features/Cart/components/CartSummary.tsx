// src/features/Cart/components/CartSummary.tsx
//componente para mostrar el resumen del carrito de compras
import React, { FC } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../store/types";
import { useNavigate } from "react-router-dom";
import { CartItem } from "../redux/cartSlice";

const CartSummary: FC = () => {
  //obtiene los items del carrito
  const { items } = useSelector((state: RootState) => state.cart);
  //estado de autenticación del usuario
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();
  //calcula subtotal, impuestos y total
  const subtotal = items.reduce(
    (total: number, item: CartItem) =>
      total + item.product.price * item.quantity,
    0
  );
  const tax = subtotal * 0.16;
  const total = subtotal + tax;

  //maneja el proceso de checkout
  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    alert("Checkout process would start here!");
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-fit sticky top-4">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Order Summary
      </h2>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax (16%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-semibold text-lg border-t pt-2">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={handleCheckout}
        disabled={items.length === 0 || !isAuthenticated}
        className={`w-full py-3 rounded-md font-semibold transition-colors ${
          items.length === 0 || !isAuthenticated
            ? "bg-gray-400 text-gray-200 cursor-not-allowed"
            : "bg-indigo-600 text-white hover:bg-indigo-700"
        }`}
      >
        {!isAuthenticated ? "Login to Checkout" : "Proceed to Checkout"}
      </button>

      {!isAuthenticated && (
        <p className="text-sm text-gray-600 mt-2 text-center">
          Please login to complete your purchase
        </p>
      )}
    </div>
  );
};

export default CartSummary;

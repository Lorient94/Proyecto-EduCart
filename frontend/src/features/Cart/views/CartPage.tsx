// src/features/Cart/views/CartPage.tsx
// Página del carrito de compras
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store/types";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
  CartItem,
} from "../redux/cartSlice";
import { Link, useNavigate } from "react-router-dom";

const CartPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  //obtiene los items del carrito y el estado de autenticación
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  //calcula subtotal, impuestos y total
  const subtotal = cartItems.reduce(
    (total: number, item: CartItem) =>
      total + item.product.price * item.quantity,
    0
  );
  const shipping = subtotal > 0 ? (subtotal > 100 ? 0 : 9.99) : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  //actualiza la cantidad de un item en el carrito + o -
  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    dispatch(updateQuantity({ productId, quantity: newQuantity }));
  };
  //elimina un item del carrito
  const handleRemoveFromCart = (productId: number) => {
    dispatch(removeFromCart(productId));
  };

  if (cartItems.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen flex flex-col">
        <main className="grow container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-indigo-700 mb-8">
            Your Shopping Cart
          </h1>
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h3 className="text-xl font-medium text-gray-600 mb-2">
              Your cart is empty
            </h3>
            <p className="text-gray-500 mb-4">
              Looks like you haven't added anything to your cart yet
            </p>
            <Link
              to="/products"
              className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700"
            >
              Browse Products
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <main className="grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-indigo-700 mb-8">
          Your Shopping Cart
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="hidden md:grid grid-cols-12 bg-gray-100 p-4 font-medium text-gray-700">
                <div className="col-span-5">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              {/* Cart Items */}
              {cartItems.map((item: CartItem) => (
                <div
                  key={item.product.id}
                  className="grid grid-cols-12 items-center p-4 border-b border-gray-100 last:border-0"
                >
                  <div className="col-span-12 md:col-span-5 flex items-center gap-4 mb-4 md:mb-0">
                    <img
                      src={item.product.image_url}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div>
                      <h4 className="font-medium text-gray-800">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => handleRemoveFromCart(item.product.id)}
                        className="text-red-500 text-sm mt-1 hover:text-red-700 flex items-center"
                      >
                        <span className="mr-1">🗑️</span>
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="col-span-4 md:col-span-2 text-gray-700 text-center mb-4 md:mb-0">
                    ${item.product.price.toFixed(2)}
                  </div>
                  <div className="col-span-4 md:col-span-3 flex items-center justify-center mb-4 md:mb-0">
                    <button
                      onClick={() =>
                        handleUpdateQuantity(
                          item.product.id,
                          Math.max(0, item.quantity - 1)
                        )
                      }
                      className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-l-md hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="w-12 h-8 flex items-center justify-center border-t border-b border-gray-300">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        handleUpdateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-r-md hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                  <div className="col-span-4 md:col-span-2 text-right font-medium">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-indigo-600">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    navigate("/login");
                    return;
                  }
                  dispatch(clearCart());
                  window.alert(
                    "Checkout simulated — order placed successfully."
                  );
                  navigate("/");
                }}
                className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 transition-colors font-medium mb-3"
              >
                Proceed to Checkout
              </button>

              <p className="text-sm text-gray-500 text-center">or</p>

              <Link
                to="/products"
                className="block text-center mt-3 text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CartPage;

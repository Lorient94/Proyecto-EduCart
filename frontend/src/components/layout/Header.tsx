// src/components/layout/Header.tsx
//componente de cabecera con navegación y estado del carrito
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../store/types";
import Icon from "../ui/Icon";
import { CartItem } from "../../features/Cart/redux/cartSlice";

const Header: React.FC = () => {
  //obtiene el conteo total de items en el carrito desde el estado global
  const cartItemsCount = useSelector((state: RootState) =>
    //muestra el total de items en el carrito sumando las cantidades
    state.cart.items.reduce(
      (total: number, item: CartItem) => total + item.quantity,
      0
    )
  );
  //obtiene el rol del usuario desde el estado global
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link
          to="/"
          className="text-white font-bold text-xl flex items-center gap-2"
        >
          <Icon name="book" size={24} className="h-6 w-6" />
          EduCart
        </Link>

        <ul className="flex space-x-6">
          <li>
            <Link
              to="/"
              className="text-white hover:bg-white/10 px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
            >
              <Icon name="home" size={20} className="h-5 w-5" />
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className="text-white hover:bg-white/10 px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
            >
              <Icon name="bookOpen" size={20} className="h-5 w-5" />
              Products
            </Link>
          </li>

          {/* Enlace de Admin - solo visible para administradores */}
          {(user?.role === "ADMIN" || user?.is_admin) && (
            <li>
              <Link
                to="/admin/products"
                className="text-white hover:bg-white/10 px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
              >
                <Icon name="settings" size={20} className="h-5 w-5" />
                Admin
              </Link>
            </li>
          )}

          <li className="relative">
            <Link
              to="/cart"
              className="text-white hover:bg-white/10 px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
            >
              <Icon name="shoppingCart" size={20} className="h-5 w-5" />
              Cart
              {cartItemsCount > 0 && ( // muestra el contador de items si es mayor a 0
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </Link>
          </li>

          {/* Enlaces de autenticación */}
          {!user ? (
            <>
              <li>
                <Link
                  to="/login"
                  className="text-white hover:bg-white/10 px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
                >
                  <Icon name="logIn" size={20} className="h-5 w-5" />
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="text-white hover:bg-white/10 px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
                >
                  <Icon name="userPlus" size={20} className="h-5 w-5" />
                  Register
                </Link>
              </li>
            </>
          ) : (
            <li>
              <span className="text-white px-4 py-2 flex items-center gap-2">
                <Icon name="user" size={20} className="h-5 w-5" />
                {user.name || user.username}
                {(user.role === "ADMIN" || user.is_admin) && (
                  <span className="text-xs bg-yellow-500 text-black px-2 py-1 rounded-full">
                    Admin
                  </span>
                )}
              </span>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Header;

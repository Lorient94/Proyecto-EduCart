// src/features/Products/components/ProductCard.tsx
// Componente de tarjeta de producto
import React, { FC, useState } from "react";
import { Product } from "../types/Product";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../Cart/redux/cartSlice";
import { RootState } from "../../../store/types";
import { useNavigate } from "react-router-dom";

//recibe un producto como prop
interface ProductCardProps {
  product: Product;
}

export const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  //obtiene el estado de autenticación del usuario
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  //estado para mostrar mensaje de login requerido
  const [showLoginMessage, setShowLoginMessage] = useState(false);

  //maneja la acción de agregar al carrito
  const handleAddToCart = () => {
    if (!isAuthenticated) {
      //si no está autenticado, muestra el mensaje de login requerido
      setShowLoginMessage(true);
      setTimeout(() => setShowLoginMessage(false), 3000);
      return;
    }
    // si esta logueado despacha la acción para agregar el producto al carrito
    dispatch(addToCart(product));
  };
  //redirecciona al login si el usuario no está autenticado
  const handleLoginRedirect = () => {
    navigate("/login", { state: { from: "cart" } });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-[1.02] relative">
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800">
            {product.name}
          </h3>
          <span className="text-indigo-600 font-bold">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center mb-3">
          <div className="flex mr-2">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300"
                }`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>
          <span className="text-sm text-gray-500">{product.rating}</span>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Category: {product.category}
        </p>

        {/* Mensaje de login requerido */}
        {showLoginMessage && (
          <div className="mb-3 p-2 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded text-sm">
            Please{" "}
            <button
              onClick={handleLoginRedirect}
              className="underline font-semibold"
            >
              login
            </button>{" "}
            to add items to cart
          </div>
        )}

        <button
          onClick={handleAddToCart}
          className={`w-full py-2 rounded-md transition-colors ${
            isAuthenticated
              ? //si está autenticado habilita el botón para agregar al carrito
                "bg-indigo-600 text-white hover:bg-indigo-700"
              : "bg-gray-400 text-gray-200 cursor-not-allowed"
          }`}
          disabled={!isAuthenticated} // deshabilita el botón si no está autenticado
          title={!isAuthenticated ? "Please login to add to cart" : ""}
        >
          {isAuthenticated ? "Add to Cart" : "Login Required"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

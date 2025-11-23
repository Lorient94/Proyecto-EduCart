// src/features/Cart/components/CartItem.tsx
//componente para mostrar un item en el carrito de compras
import React from "react";
import { CartItem as CartItemType } from "../../../types/global";

interface CartItemProps {
  //item del carrito a mostrar
  item: CartItemType;
  //función para manejar cambios en la cantidad
  onQuantityChange: (productId: number, quantity: number) => void;
  //función para manejar la eliminación del item
  onRemove: (productId: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({
  item,
  onQuantityChange,
  onRemove,
}) => {
  //calcula el subtotal del item (precio * cantidad)
  const subtotal = item.product.price * item.quantity;

  return (
    <div className="grid grid-cols-12 items-center p-4 border-b border-gray-100 last:border-0">
      {/* Product Info */}
      <div className="col-span-12 md:col-span-5 flex items-center gap-4 mb-4 md:mb-0">
        <img
          src={item.product.image_url || `/api/placeholder/64/64`}
          alt={item.product.name}
          className="w-16 h-16 object-cover rounded-md"
        />
        <div>
          <h4 className="font-medium text-gray-800">{item.product.name}</h4>
          <button
            onClick={() => onRemove(item.product.id)}
            className="text-red-500 text-sm mt-1 hover:text-red-700 flex items-center"
          >
            <span className="mr-1">🗑️</span>
            Remove
          </button>
        </div>
      </div>

      {/* Precio */}
      <div className="col-span-4 md:col-span-2 text-gray-700 text-center mb-4 md:mb-0">
        ${item.product.price.toFixed(2)}
      </div>

      {/* Cantidad */}
      <div className="col-span-4 md:col-span-3 flex items-center justify-center mb-4 md:mb-0">
        <button
          onClick={() => onQuantityChange(item.product.id, item.quantity - 1)}
          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-l-md hover:bg-gray-100"
        >
          <span className="text-gray-600">-</span>
        </button>
        <span className="w-12 h-8 flex items-center justify-center border-t border-b border-gray-300">
          {item.quantity}
        </span>
        <button
          onClick={() => onQuantityChange(item.product.id, item.quantity + 1)}
          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-r-md hover:bg-gray-100"
        >
          <span className="text-gray-600">+</span>
        </button>
      </div>

      {/* Subtotal */}
      <div className="col-span-4 md:col-span-2 text-right font-medium">
        ${subtotal.toFixed(2)}
      </div>
    </div>
  );
};

export default CartItem;

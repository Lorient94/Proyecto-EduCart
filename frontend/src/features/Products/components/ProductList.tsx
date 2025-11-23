// src/features/Products/components/ProductList.tsx
// Componente para listar productos
import { FC } from "react";
import { ProductCard } from "../../../components/ui/ProductCard";
import { useProducts } from "../hooks/useProducts";
import { FilterState } from "./ProductFilters";
import { Product } from "../types/Product";

//puede recibir filtros, o usar el hook useProductos para traerlos de la API
//estado de carga y error
interface ProductListProps {
  filters?: FilterState;
  products?: Product[];
  isLoading?: boolean;
  error?: Error | null;
}

export const ProductList: FC<ProductListProps> = ({
  filters,
  products,
  isLoading,
  error,
}) => {
  //si no se pasan productos por props, usa el hook para traerlos
  const {
    data: fetched,
    isLoading: loadingHook,
    error: hookError,
  } = products ? ({ data: undefined } as any) : useProducts(filters);
  // determina la lista final de productos, estado de carga y error
  const list = products ?? fetched;
  const loading = isLoading ?? loadingHook;
  const err = error ?? hookError;
  // muestra estado de carga, error o la lista de productos
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }
  // muestra mensaje de error si existe
  if (err) {
    return (
      <div className="text-center text-red-600">
        Error loading products: {err.message}
      </div>
    );
  }
  // renderiza la grilla de productos
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {list?.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;

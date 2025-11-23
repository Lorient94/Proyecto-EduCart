// src/features/Products/views/ProductPage.tsx (versión alternativa)
// Página principal para mostrar productos con filtros
import { FC, useState } from "react";
import { ProductList } from "../components/ProductList";
import { ProductFilters } from "../components/ProductFilters";
import { FilterState } from "../components/ProductFilters";
import { useProducts } from "../hooks/useProducts";
import { useSelector } from "react-redux";
import { RootState } from "../../../store/types";
import { Link } from "react-router-dom";

const ProductPage: FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 500],
    sortBy: "featured",
  });

  //maneja el cambio en los filtros
  const handleFilterChange = (newFilters: FilterState) => {
    console.log("Filtros cambiados:", newFilters);
    setFilters(newFilters);
  };
  //obtiene productos usando el hook productService con los filtros actuales
  const { data: products, isLoading, error } = useProducts(filters);
  // obtiene el estado de autenticación del usuario desde el store
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  return (
    <main className="flex-grow container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-indigo-700 mb-2">
        Educational Products
      </h1>

      {/* Mensaje destacado para usuarios no autenticados */}
      {!isAuthenticated && (
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-blue-800 font-medium">
                  Log in to start adding products to your cart!
                </p>
                <p className="text-blue-600 text-sm">
                  Create an account or sign in to save your favorite items.
                </p>
              </div>
            </div>
            <Link
              to="/login" //enlace a la página de login
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Log In
            </Link>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filtros de productos */}
        <ProductFilters onFilterChange={handleFilterChange} />

        <div className="flex-grow">
          {/* Mostrar información del filtrado */}
          <div className="mb-4 text-gray-600">
            {products && (
              <p>
                Showing {products.length} product
                {products.length !== 1 ? "s" : ""}
                {filters.categories && filters.categories.length > 0 && (
                  <span> in {filters.categories.join(", ")}</span>
                )}
              </p>
            )}
          </div>

          {/* Estados de carga y error */}
          {isLoading && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading products...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              Error loading products: {error.message}
            </div>
          )}

          {products && products.length === 0 && !isLoading && (
            <div className="text-center py-8 text-gray-500">
              No products found with the selected filters.
            </div>
          )}

          {products && products.length > 0 && (
            //Lista de productos
            <ProductList products={products} />
          )}
        </div>
      </div>
    </main>
  );
};

export default ProductPage;

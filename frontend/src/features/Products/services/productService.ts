// src/features/Products/services/productService.ts
// Servicio para manejar llamadas a la API
import axiosInstance from "../../../lib/axiosInstance";
import { Product } from "../../../types/global";
import { FilterState } from "../components/ProductFilters";

export const productService = {
  //función para obtener productos
  getProducts: async (filters?: FilterState): Promise<Product[]> => {
    try {
      console.log("Solicitando productos con filtros:", filters);
      //llamada a la API para obtener productos
      const response = await axiosInstance.get("/products");
      let products = response.data;

      console.log("Productos recibidos de API:", products.length);

      // Aplicar filtros
      if (filters?.categories && filters.categories.length > 0) {
        console.log("Filtrando por categorías:", filters.categories);
        const filteredProducts = products.filter((product: Product) =>
          filters.categories!.includes(product.category)
        );
        console.log(
          "Productos después de filtro categorías:",
          filteredProducts.length
        );
        products = filteredProducts;
      }
      // Filtrar por rango de precios
      if (filters?.priceRange) {
        console.log("Filtrando por precio:", filters.priceRange);
        products = products.filter(
          (product: Product) =>
            product.price >= filters.priceRange![0] &&
            product.price <= filters.priceRange![1]
        );
      }

      // Ordenar
      if (filters?.sortBy && filters.sortBy !== "featured") {
        console.log("Ordenando por:", filters.sortBy);
        switch (filters.sortBy) {
          case "price-low":
            products.sort((a: Product, b: Product) => a.price - b.price);
            break;
          case "price-high":
            products.sort((a: Product, b: Product) => b.price - a.price);
            break;
          case "rating":
            products.sort((a: Product, b: Product) => b.rating - a.rating);
            break;
        }
      }

      console.log("Productos finales a mostrar:", products.length);
      return products; //devuelve la lista final de productos
    } catch (error) {
      console.error("Error fetching products from API:", error);
      throw error;
    }
  },
};

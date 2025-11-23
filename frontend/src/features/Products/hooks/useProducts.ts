// src/features/Products/hooks/useProducts.ts
// Hook personalizado para obtener productos con react-query
import { useQuery } from "@tanstack/react-query";
import { Product } from "../types/Product";
import { productService } from "../services/productService";
import { FilterState } from "../components/ProductFilters";

export const useProducts = (filters?: FilterState) => {
  // utiliza react-query para obtener productos con filtros opcionales
  return useQuery<Product[], Error>({
    queryKey: ["products", filters], // clave única para la caché
    //función para obtener productos desde el servicio con los filtros dados
    queryFn: () => productService.getProducts(filters),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

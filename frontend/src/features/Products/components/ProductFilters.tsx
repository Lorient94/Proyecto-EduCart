// src/features/Products/components/ProductFilters.tsx
// Componente para filtrar productos por categoría, rango de precios y orden
import { FC, useState } from "react";

export interface FilterState {
  categories?: string[];
  priceRange?: [number, number];
  sortBy?: string;
}
//props para el componente de filtros de productos
interface ProductFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

export const ProductFilters: FC<ProductFiltersProps> = ({ onFilterChange }) => {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 500],
    sortBy: "featured",
  });

  const availableCategories = [
    "Books",
    "Tech Gadgets",
    "Stationery",
    "Workspace",
  ];

  //maneja el cambio en la selección de categorías
  const handleCategoryChange = (category: string, checked: boolean) => {
    const currentCategories = filters.categories || [];
    const newCategories = checked
      ? [...currentCategories, category]
      : currentCategories.filter((c) => c !== category);

    const newFilters = { ...filters, categories: newCategories };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };
  //maneja el cambio en el rango de precios
  const handlePriceChange = (value: number) => {
    const newPriceRange: [number, number] = [0, value];
    const newFilters = { ...filters, priceRange: newPriceRange };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };
  //maneja el cambio en el criterio de ordenamiento
  const handleSortChange = (value: string) => {
    const newFilters = { ...filters, sortBy: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="w-full md:w-64 bg-white p-4 rounded-lg shadow-md h-fit sticky top-4">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Filters</h2>

      {/* Categorías */}
      <div className="mb-6">
        <h3 className="font-medium mb-2 text-gray-700">Categories</h3>
        <ul className="space-y-2">
          {availableCategories.map((category) => (
            <li key={category}>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="rounded text-indigo-600"
                  checked={(filters.categories || []).includes(category)}
                  onChange={(e) =>
                    handleCategoryChange(category, e.target.checked)
                  }
                />
                <span>{category}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      {/* Rango de precios */}
      <div className="mb-6">
        <h3 className="font-medium mb-2 text-gray-700">Price Range</h3>
        <input
          type="range"
          min="0"
          max="500"
          value={filters.priceRange?.[1] || 500}
          className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer"
          onChange={(e) => handlePriceChange(parseInt(e.target.value))}
        />
        <div className="flex justify-between mt-2 text-sm text-gray-600">
          <span>$0</span>
          <span>${filters.priceRange?.[1] || 500}</span>
        </div>
      </div>

      {/* Ordenar por */}
      <div className="mb-6">
        <h3 className="font-medium mb-2 text-gray-700">Sort By</h3>
        <select
          value={filters.sortBy || "featured"}
          onChange={(e) => handleSortChange(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>
    </div>
  );
};

export default ProductFilters;

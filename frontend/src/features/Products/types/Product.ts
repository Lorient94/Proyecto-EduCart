// src/features/Products/types/Product.ts
// Definición del tipo Product
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image_url: string;
  category: string;
  rating: number;
  stock: number;
}

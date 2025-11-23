// src/types/global.d.ts
//define tipos globales usados en la aplicación
export interface User {
  id: number;
  username: string;
  email: string;
  is_admin: boolean;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  rating: number;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

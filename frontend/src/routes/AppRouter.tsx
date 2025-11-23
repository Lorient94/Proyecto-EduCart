// src/routes/AppRoutes.tsx
//define las rutas principales de la aplicación
import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "../features/Home/views/HomePage";
import ProductPage from "../features/Products/views/ProductPage";
import CartPage from "../features/Cart/views/CartPage";
import LoginPage from "../features/Auth/views/LoginPage";
import RegisterPage from "../features/Auth/views/RegisterPage";
import AdminProductsPage from "../features/Admin/views/AdminProductsPage";
import ProtectedRoute from "../components/auth/ProtectedRoute";

//componente que define las rutas de la aplicación
const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/products" element={<ProductPage />} />
      <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/admin/products" element={<AdminProductsPage />} />
    </Routes>
  );
};

export default AppRoutes;

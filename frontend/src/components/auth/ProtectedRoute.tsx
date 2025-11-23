// src/components/auth/ProtectedRoute.tsx
//componente que protege rutas para usuarios autenticados
import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store/types";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  //children representa las rutas protegidas que se quieren renderizar
  children: React.ReactNode;
}
//usa useSelector para acceder al estado de autenticación con Redux Toolkit
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  //si no está autenticado, redirige a la página de login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  //si está autenticado, renderiza los hijos (la ruta protegida)
  return <>{children}</>;
};

export default ProtectedRoute;

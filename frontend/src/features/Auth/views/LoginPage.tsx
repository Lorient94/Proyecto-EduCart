// src/features/Auth/views/LoginPage.tsx
// Página de inicio de sesión para usuarios
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axiosInstance from "../../../lib/axiosInstance";
import { login } from "../redux/authSlice";

interface LocationState {
  from?: string;
}
//componente funcional para la página de login
export const LoginPage: React.FC = () => {
  //estado para los datos del formulario
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  //estado para indicar si se está cargando la solicitud
  const [loading, setLoading] = useState(false);
  //redux dispatch para despachar acciones
  const dispatch = useDispatch();
  //navegación para redirigir después del login
  const navigate = useNavigate();
  //obtiene la ubicación actual para redirigir después del login
  const location = useLocation();
  //estado para manejar errores de login
  const [error, setError] = useState<string | null>(null);

  //actualiza cambios en los campos del formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  //maneja el envío del formulario de login
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      //llama al endpoint de login
      const res = await axiosInstance.post("/auth/login", {
        username: formData.username,
        password: formData.password,
      });
      //obtiene el token y el usuario de la respuesta
      const access_token = res.data?.access_token;
      const user = res.data?.user;

      if (!access_token || !user) {
        throw new Error("Invalid response from server");
      }
      //despacha la acción de login al store
      dispatch(login({ user, token: access_token }));

      // Redirigir a la página anterior o al carrito
      const from = (location.state as LocationState)?.from || "/cart";
      navigate(from, { replace: true });
    } catch (err: any) {
      const msg = err?.response?.data?.detail || err.message || "Login failed";
      setError(String(msg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded">
              {error}
            </div>
          )}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                name="username"
                type="text"
                required
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
            <div className="text-center">
              <Link
                to="/register"
                className="text-blue-600 hover:text-blue-800"
              >
                ¿No tienes cuenta? Regístrate aquí
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;

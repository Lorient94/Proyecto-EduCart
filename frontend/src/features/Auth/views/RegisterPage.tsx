// src/features/Auth/views/RegisterPage.tsx
// Página de registro para nuevos usuarios
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axiosInstance from "../../../lib/axiosInstance";
import { login } from "../redux/authSlice";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";

//componente funcional para la página de registro
const RegisterPage: React.FC = () => {
  //estado para los datos del formulario
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  //estado para indicar si se está cargando la solicitud
  const [loading, setLoading] = useState(false);
  //estado para manejar errores de registro
  const [error, setError] = useState("");
  //redux dispatch para despachar acciones
  const dispatch = useDispatch();
  //navegación para redirigir después del registro
  const navigate = useNavigate();

  //maneja cambios en los campos del formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  //maneja el envío del formulario de registro
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    // valida que las contraseñas coincidan
    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);

    try {
      // Llamar al endpoint de registro (POST)
      await axiosInstance.post("/auth/register", {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      // Después del registro, autenticar para obtener token
      const loginRes = await axiosInstance.post("/auth/login", {
        username: formData.username,
        password: formData.password,
      });
      // obtiene el token y el usuario de la respuesta
      const access_token = loginRes.data?.access_token;
      const user = loginRes.data?.user;
      // valida la respuesta del servidor
      if (!access_token || !user) {
        throw new Error("Registration succeeded but login failed");
      }
      // despacha la acción de login al store
      dispatch(login({ user, token: access_token }));
      navigate("/cart");
    } catch (err: any) {
      const msg =
        err?.response?.data?.detail || err.message || "Registration failed";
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
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{" "}
            <Link
              to="/login"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              sign in to existing account
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <Input
              label="Username"
              name="username"
              type="text"
              required
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a username"
            />
            <Input
              label="Email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
            <Input
              label="Password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
            />
            <Input
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
            />
          </div>

          <div className="flex flex-col gap-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </Button>
            <div className="text-center">
              <Link to="/login" className="text-blue-600 hover:text-blue-800">
                ¿Ya tienes cuenta? Inicia sesión aquí
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;

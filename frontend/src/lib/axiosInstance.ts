// src/lib/axiosInstance.ts
//axios es una librería para hacer solicitudes HTTP
import axios from "axios";
import { store } from "../store/store";
import type { InternalAxiosRequestConfig } from "axios";

//crea una instancia de axios con configuración por defecto
//para no repetir la URL base en cada solicitud
const axiosInstance = axios.create({
  baseURL: "http://localhost:8000",
});

//interceptor de solicitud
//se obtiene el token del estado global
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const state = store.getState();
    const token = state.auth.token || localStorage.getItem("token");

    if (token) {
      // Aseguramos que headers exista y tenga el tipo correcto
      if (!config.headers) {
        config.headers = {} as InternalAxiosRequestConfig["headers"];
      }
      config.headers.Authorization = `Bearer ${token}`;
    }
    //devuelve la configuración modificada
    return config;
  },
  //maneja errores en la solicitud
  (error) => Promise.reject(error)
);

export default axiosInstance;

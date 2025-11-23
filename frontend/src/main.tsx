// src/main.tsx
//punto de entrada principal de la aplicación
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

//renderiza el componente raíz App
//ReactDOM.createRoot selecciona el elemento con id "root" en el HTML
ReactDOM.createRoot(document.getElementById("root")!).render(
  //detecta problemas potenciales en la app durante el desarrollo
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

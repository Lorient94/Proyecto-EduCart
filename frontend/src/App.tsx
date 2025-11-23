// src/App.tsx
//componente raíz de la aplicación
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/store";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import HomePage from "./features/Home/views/HomePage";
import ProductPage from "./features/Products/views/ProductPage";
import CartPage from "./features/Cart/views/CartPage";
import LoginPage from "./features/Auth/views/LoginPage";
import RegisterPage from "./features/Auth/views/RegisterPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppRoutes from "./routes/AppRouter";

// Crear cliente de React Query
//maneja el caché, refetching automático, stale-time, etc.
//permite que cualquier componente use queries y mutations
const queryClient = new QueryClient();

const App: React.FC = () => {
  return (
    //envuelve toda la app para que los componentes puedan usar React Query
    <QueryClientProvider client={queryClient}>
      {/*envuelve la app para que los componentes puedan acceder al store*/}
      <Provider store={store}>
        {/*gestiona rutas en la app*/}
        <Router>
          <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />
            <main className="flex-grow">
              {/*define las rutas dinámicas de la app*/}
              <AppRoutes />
            </main>
            <Footer />
          </div>
        </Router>
      </Provider>
    </QueryClientProvider>
  );
};

export default App;

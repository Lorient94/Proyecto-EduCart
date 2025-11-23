// src/components/HomePage.tsx
//componente de la página de inicio
import React from "react";
import { Link } from "react-router-dom";

const HomePage: React.FC = () => {
  return (
    <main className="flex-grow container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-indigo-700 mb-4">
          Welcome to EduCart
        </h1>
        <p className="text-xl text-gray-600">
          Your smart learning resources marketplace
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Study Materials Card */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
          <img
            src="/images/Home1.webp"
            alt="Educational Books"
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Study Materials
            </h3>
            <p className="text-gray-600 mb-4">
              Essential books and resources for your learning journey
            </p>
            <Link
              //navegación a la página de productos
              to="/products"
              className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
            >
              Browse Collection
            </Link>
          </div>
        </div>

        {/* Tech Tools Card */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
          <img
            src="/images/Home2.webp"
            alt="Tech Gadgets"
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Tech Tools
            </h3>
            <p className="text-gray-600 mb-4">
              Devices to enhance your learning experience
            </p>
            <Link
              //navegación a la página de productos con filtro de categoría
              to="/products?category=Tech Gadgets"
              className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
            >
              Explore Gadgets
            </Link>
          </div>
        </div>

        {/* Workspace Setup Card */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
          <img
            src="/images/Home3.webp"
            alt="Workspace Essentials"
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Workspace Setup
            </h3>
            <p className="text-gray-600 mb-4">
              Everything you need for a productive study space
            </p>
            <Link
              //navegación a la página de productos con filtro de categoría
              to="/products?category=Workspace"
              className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
            >
              View Options
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default HomePage;

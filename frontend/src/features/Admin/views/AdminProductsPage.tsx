// src/features/Admin/views/AdminProductsPage.tsx
// Página de administración de productos
import React, { useState, useEffect } from "react";
import { Product } from "../../Products/types/Product";
import axiosInstance from "../../../lib/axiosInstance";
import { useAppSelector } from "../../../store/hooks";

const AdminProductsPage: React.FC = () => {
  // estado local para productos
  const [products, setProducts] = useState<Product[]>([]);
  // estado para carga
  const [loading, setLoading] = useState(false);
  // estado para mostrar formulario de agregar
  const [showForm, setShowForm] = useState(false);
  // estado para producto en edición
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  // estado para datos del formulario
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    category: "Books",
    image_url: "",
    stock: 0,
  });

  // obtener usuario del store
  const { user } = useAppSelector((state) => state.auth);
  // cargar productos al montar el componente o cambiar usuario
  useEffect(() => {
    // solo cargar si el usuario es admin
    if (user?.role === "ADMIN" || user?.is_admin) {
      loadProducts();
    }
  }, [user]);
  // función para cargar productos desde la API
  const loadProducts = async () => {
    try {
      const response = await axiosInstance.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  };
  // manejar el envío del formulario para agregar/editar producto
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // si editingProduct  es una edición
      if (editingProduct) {
        await axiosInstance.put(`/products/${editingProduct.id}`, formData);
      } else {
        // si es un nuevo producto
        await axiosInstance.post("/products", formData);
      }
      // reset form
      setShowForm(false);
      setEditingProduct(null);
      setFormData({
        name: "",
        description: "",
        price: 0,
        category: "Books",
        image_url: "",
        stock: 0,
      });
      loadProducts();
    } catch (error) {
      console.error("Error saving product:", error);
    } finally {
      setLoading(false);
    }
  };
  // manejar la edición de un producto
  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image_url: product.image_url,
      stock: product.stock,
    });
    setShowForm(true);
  };
  // manejar la eliminación de un producto
  const handleDelete = async (productId: number) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar este producto?"))
      return;
    try {
      await axiosInstance.delete(`/products/${productId}`);
      loadProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };
  // si el usuario no es admin, mostrar mensaje de no permisos
  if (user?.role !== "ADMIN" && !user?.is_admin) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-600">
          No tienes permisos de administrador
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-indigo-700">
          Administrar Productos
        </h1>
        <button
          onClick={() => {
            setEditingProduct(null);
            setFormData({
              name: "",
              description: "",
              price: 0,
              category: "Books",
              image_url: "",
              stock: 0,
            });
            setShowForm(true);
          }}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
        >
          Agregar Producto
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">
              {editingProduct ? "Editar Producto" : "Nuevo Producto"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-medium mb-1">Nombre</label>
                <input
                  type="text"
                  placeholder="Nombre"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Descripción</label>
                <textarea
                  placeholder="Descripción"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Precio</label>
                <input
                  type="number"
                  placeholder="Precio"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      price: parseFloat(e.target.value),
                    })
                  }
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Stock</label>
                <input
                  type="number"
                  placeholder="Stock"
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      stock: parseInt(e.target.value),
                    })
                  }
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Categoría</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="Books">Books</option>
                  <option value="Tech Gadgets">Tech Gadgets</option>
                  <option value="Stationery">Stationery</option>
                  <option value="Workspace">Workspace</option>
                </select>
              </div>

              <div>
                <label className="block font-medium mb-1">URL de imagen</label>
                <input
                  type="text"
                  placeholder="URL de imagen"
                  value={formData.image_url}
                  onChange={(e) =>
                    setFormData({ ...formData, image_url: e.target.value })
                  }
                  className="w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700"
                >
                  {loading ? "Guardando..." : "Guardar"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingProduct(null);
                  }}
                  className="flex-1 bg-gray-600 text-white py-2 rounded-md hover:bg-gray-700"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-2">
                {product.description}
              </p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-indigo-600 font-bold">
                  ${product.price}
                </span>
                <span className="text-sm text-gray-500">
                  Stock: {product.stock}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(product)}
                  className="flex-1 bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="flex-1 bg-red-600 text-white py-1 rounded hover:bg-red-700"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProductsPage;

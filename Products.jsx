import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";
import { useApp } from "../Context/AppContext";

function Products() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useApp();

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    lowStockLimit: 15,
  });

  const filteredProducts = products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function resetForm() {
    setForm({
      name: "",
      category: "",
      price: "",
      stock: "",
      lowStockLimit: 15,
    });

    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.name ||
      !form.category ||
      !form.price ||
      form.stock === ""
    ) {
      return;
    }

    const productData = {
      name: form.name,
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      lowStockLimit: Number(form.lowStockLimit) || 15,
    };

    if (editingId) {
      updateProduct({
        id: editingId,
        ...productData,
      });
    } else {
      addProduct(productData);
    }

    resetForm();
    setShowForm(false);
  }

  function handleEdit(product) {
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      lowStockLimit: product.lowStockLimit || 15,
    });

    setEditingId(product.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    deleteProduct(id);
  }

  function getStatus(stock, limit) {
    if (stock === 0) {
      return "Out of Stock";
    }

    if (stock <= limit) {
      return "Low Stock";
    }

    return "In Stock";
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Navbar
          title="Products"
          description="Manage your products and inventory"
        />

        <div className="p-6 md:p-8">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Product List
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                View and manage all products
              </p>
            </div>

            <button
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              + Add Product
            </button>
          </div>

          {/* Form */}
          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6"
            >
              <h2 className="text-lg font-bold text-slate-800 mb-5">
                {editingId
                  ? "Edit Product"
                  : "Add Product"}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Product Name"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

                <input
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Category"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

                <input
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="Price"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

                <input
                  name="stock"
                  type="number"
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="Stock"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

                <input
                  name="lowStockLimit"
                  type="number"
                  min="0"
                  value={form.lowStockLimit}
                  onChange={handleChange}
                  placeholder="Low Stock Alert Limit"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

              </div>

              <div className="flex gap-3 mt-5">

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold"
                >
                  {editingId
                    ? "Update Product"
                    : "Add Product"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-5 py-3 rounded-xl font-semibold"
                >
                  Cancel
                </button>

              </div>
            </form>
          )}

          {/* Search */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search products..."
              className="w-full max-w-md px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />

          </div>

          {/* Products Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Product
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Category
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Price
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Stock
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Status
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Action
                    </th>

                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {filteredProducts.map((product) => {

                    const status = getStatus(
                      product.stock,
                      product.lowStockLimit || 15
                    );

                    return (
                      <tr
                        key={product.id}
                        className="hover:bg-slate-50 transition"
                      >

                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-semibold">
                              {product.name.charAt(0)}
                            </div>

                            <span className="font-semibold text-slate-700">
                              {product.name}
                            </span>

                          </div>

                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500">
                          {product.category}
                        </td>

                        <td className="px-6 py-4 text-sm font-semibold text-slate-700">
                          ${product.price}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {product.stock}
                        </td>

                        <td className="px-6 py-4">

                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              status === "In Stock"
                                ? "bg-green-100 text-green-700"
                                : status === "Low Stock"
                                ? "bg-orange-100 text-orange-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {status}
                          </span>

                        </td>

                        <td className="px-6 py-4">

                          <button
                            onClick={() =>
                              handleEdit(product)
                            }
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium mr-4"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(product.id)
                            }
                            className="text-red-500 hover:text-red-700 text-sm font-medium"
                          >
                            Delete
                          </button>

                        </td>

                      </tr>
                    );
                  })}

                  {filteredProducts.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        className="text-center py-10 text-slate-500"
                      >
                        No products found
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>
      </main>
    </div>
  );
}

export default Products;
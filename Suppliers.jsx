import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([
    {
      id: 1,
      name: "Tech Supplies Co.",
      contact: "Ahmed Hassan",
      email: "tech@example.com",
      phone: "01012345678",
      product: "Laptop Pro",
      quantity: 20,
      expectedDelivery: "2026-08-05",
      status: "Pending",
    },
    {
      id: 2,
      name: "Global Accessories",
      contact: "Mohamed Ali",
      email: "global@example.com",
      phone: "01123456789",
      product: "Wireless Mouse",
      quantity: 50,
      expectedDelivery: "2026-08-20",
      status: "Pending",
    },
    {
      id: 3,
      name: "Digital Store",
      contact: "Omar Hassan",
      email: "digital@example.com",
      phone: "01234567890",
      product: "Keyboard Mechanical",
      quantity: 30,
      expectedDelivery: "2026-08-10",
      status: "Pending",
    },
    {
      id: 4,
      name: "Dell Inc.",
      contact: "Youssef Adel",
      email: "dell@example.com",
      phone: "01512345678",
      product: "Monitor 24 inch",
      quantity: 20,
      expectedDelivery: "2026-08-15",
      status: "Completed",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    contact: "",
    email: "",
    phone: "",
    product: "",
    quantity: "",
    expectedDelivery: "",
    status: "Pending",
  });

  const filteredSuppliers = suppliers.filter((supplier) =>
    supplier.name.toLowerCase().includes(search.toLowerCase())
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
      contact: "",
      email: "",
      phone: "",
      product: "",
      quantity: "",
      expectedDelivery: "",
      status: "Pending",
    });

    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.name ||
      !form.contact ||
      !form.email ||
      !form.phone ||
      !form.product
    ) {
      return;
    }

    const supplierData = {
      ...form,
      quantity: Number(form.quantity) || 0,
    };

    if (editingId) {
      setSuppliers((prevSuppliers) =>
        prevSuppliers.map((supplier) =>
          supplier.id === editingId
            ? {
                ...supplier,
                ...supplierData,
              }
            : supplier
        )
      );
    } else {
      setSuppliers((prevSuppliers) => [
        ...prevSuppliers,
        {
          id: Date.now(),
          ...supplierData,
        },
      ]);
    }

    resetForm();
    setShowForm(false);
  }

  function handleEdit(supplier) {
    setForm({
      name: supplier.name,
      contact: supplier.contact,
      email: supplier.email,
      phone: supplier.phone,
      product: supplier.product || "",
      quantity: supplier.quantity || "",
      expectedDelivery: supplier.expectedDelivery || "",
      status: supplier.status || "Pending",
    });

    setEditingId(supplier.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    setSuppliers((prevSuppliers) =>
      prevSuppliers.filter((supplier) => supplier.id !== id)
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">

      <Sidebar />

      <main className="flex-1 min-w-0">

        {/* Navbar */}
        <Navbar
          title="Suppliers"
          description="Manage your suppliers and purchasing sources"
        />

        <div className="p-6 md:p-8">

          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Supplier List
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                View and manage all suppliers
              </p>
            </div>

            <button
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              + Add Supplier
            </button>

          </div>

          {/* Add / Edit Form */}
          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6"
            >

              <h2 className="text-lg font-bold text-slate-800 mb-5">
                {editingId ? "Edit Supplier" : "Add Supplier"}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Supplier Name */}
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Supplier Name"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

                {/* Contact */}
                <input
                  name="contact"
                  value={form.contact}
                  onChange={handleChange}
                  placeholder="Contact Person"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

                {/* Email */}
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

                {/* Phone */}
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

                {/* Product */}
                <input
                  name="product"
                  value={form.product}
                  onChange={handleChange}
                  placeholder="Product Name"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

                {/* Quantity */}
                <input
                  name="quantity"
                  type="number"
                  min="0"
                  value={form.quantity}
                  onChange={handleChange}
                  placeholder="Quantity"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

                {/* Expected Delivery */}
                <input
                  name="expectedDelivery"
                  type="date"
                  value={form.expectedDelivery}
                  onChange={handleChange}
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                />

                {/* Status */}
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

              </div>

              <div className="flex gap-3 mt-5">

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
                >
                  {editingId ? "Update Supplier" : "Add Supplier"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-5 py-3 rounded-xl font-semibold transition"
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
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search suppliers..."
              className="w-full max-w-md px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
            />

          </div>

          {/* Suppliers Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-50 border-b border-slate-200">

                  <tr>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Supplier
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Contact
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Email
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Phone
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Product
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Quantity
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Delivery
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

                  {filteredSuppliers.map((supplier) => (

                    <tr
                      key={supplier.id}
                      className="hover:bg-slate-50 transition"
                    >

                      {/* Supplier */}
                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-semibold">
                            {supplier.name.charAt(0)}
                          </div>

                          <span className="font-semibold text-slate-700">
                            {supplier.name}
                          </span>

                        </div>

                      </td>

                      {/* Contact */}
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {supplier.contact}
                      </td>

                      {/* Email */}
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {supplier.email}
                      </td>

                      {/* Phone */}
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {supplier.phone}
                      </td>

                      {/* Product */}
                      <td className="px-6 py-4 text-sm font-semibold text-slate-700">
                        {supplier.product}
                      </td>

                      {/* Quantity */}
                      <td className="px-6 py-4 text-sm font-semibold text-slate-700">
                        {supplier.quantity}
                      </td>

                      {/* Delivery */}
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {supplier.expectedDelivery || "-"}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            supplier.status === "Completed"
                              ? "bg-green-100 text-green-700"
                              : supplier.status === "Pending"
                              ? "bg-orange-100 text-orange-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {supplier.status}
                        </span>

                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 whitespace-nowrap">

                        <button
                          onClick={() => handleEdit(supplier)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium mr-4"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(supplier.id)}
                          className="text-red-500 hover:text-red-700 text-sm font-medium"
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Suppliers;
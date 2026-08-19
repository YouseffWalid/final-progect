import { useState } from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import { useApp } from "../Context/AppContext";

function Sales() {
  const {
    sales,
    products,
    addSale,
    deleteSale,
  } = useApp();

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    customer: "",
    product: "",
    quantity: "",
    status: "Completed",
  });

  // =========================
  // SEARCH
  // =========================

  const filteredSales = sales.filter((sale) => {
    const text = search.toLowerCase();

    return (
      sale.id.toLowerCase().includes(text) ||
      sale.customer.toLowerCase().includes(text) ||
      sale.product.toLowerCase().includes(text)
    );
  });

  // =========================
  // SELECTED PRODUCT
  // =========================

  const selectedProduct = products.find(
    (product) => product.name === form.product
  );

  const total =
    selectedProduct && form.quantity
      ? Number(selectedProduct.price) *
        Number(form.quantity)
      : 0;

  // =========================
  // FORM
  // =========================

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function resetForm() {
    setForm({
      customer: "",
      product: "",
      quantity: "",
      status: "Completed",
    });

    setShowForm(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.customer ||
      !form.product ||
      !form.quantity
    ) {
      alert("Please complete all fields.");
      return;
    }

    if (!selectedProduct) {
      alert("Please select a product.");
      return;
    }

    const quantity = Number(form.quantity);

    if (quantity <= 0) {
      alert("Quantity must be greater than 0.");
      return;
    }

    if (
      form.status === "Completed" &&
      quantity > Number(selectedProduct.stock)
    ) {
      alert(
        `Not enough stock. Available: ${selectedProduct.stock}`
      );
      return;
    }

    const newSale = {
      customer: form.customer,
      product: form.product,
      quantity,
      total,
      date: new Date().toLocaleDateString("en-GB"),
      status: form.status,
    };

    const result = addSale(newSale);

    if (!result || result.success === false) {
      alert(
        result?.message ||
          "Unable to create sale."
      );
      return;
    }

    alert("Sale created successfully.");

    resetForm();
  }

  // =========================
  // DELETE
  // =========================

  function handleDeleteSale(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this sale?"
    );

    if (!confirmed) return;

    const result = deleteSale(id);

    if (result?.success === false) {
      alert(
        result.message ||
          "Unable to delete sale."
      );
      return;
    }

    alert("Sale deleted successfully.");
  }

  // =========================
  // STATISTICS
  // =========================

  const completedSales = sales.filter(
    (sale) => sale.status === "Completed"
  );

  const pendingSales = sales.filter(
    (sale) => sale.status === "Pending"
  );

  const cancelledSales = sales.filter(
    (sale) => sale.status === "Cancelled"
  );

  const totalSales = completedSales.reduce(
    (sum, sale) =>
      sum + Number(sale.total),
    0
  );

  return (
    <div className="min-h-screen bg-slate-100 flex">

      <Sidebar />

      <main className="flex-1 min-w-0">

        <Navbar
          title="Sales"
          description="Manage sales and customer orders"
        />

        <div className="p-6 md:p-8">

          {/* STATISTICS */}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <p className="text-sm text-slate-500">
                Total Sales
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-2">
                ${totalSales.toLocaleString()}
              </h2>

              <p className="text-sm text-green-600 mt-2">
                Completed sales
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <p className="text-sm text-slate-500">
                Completed Orders
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-2">
                {completedSales.length}
              </h2>

              <p className="text-sm text-green-600 mt-2">
                Completed orders
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <p className="text-sm text-slate-500">
                Pending Orders
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-2">
                {pendingSales.length}
              </h2>

              <p className="text-sm text-orange-600 mt-2">
                Needs attention
              </p>
            </div>

          </div>

          {/* HEADER */}

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Sales Orders
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                View and manage all sales transactions
              </p>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              + New Sale
            </button>

          </div>

          {/* FORM */}

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6"
            >

              <h2 className="text-lg font-bold text-slate-800 mb-5">
                Create New Sale
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Customer */}

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Customer
                  </label>

                  <input
                    type="text"
                    name="customer"
                    value={form.customer}
                    onChange={handleChange}
                    placeholder="Customer name"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                {/* Product */}

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Product
                  </label>

                  <select
                    name="product"
                    value={form.product}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  >

                    <option value="">
                      Select Product
                    </option>

                    {products.map((product) => (
                      <option
                        key={product.id}
                        value={product.name}
                        disabled={product.stock === 0}
                      >
                        {product.name} — Stock:{" "}
                        {product.stock}
                      </option>
                    ))}

                  </select>
                </div>

                {/* Quantity */}

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Quantity
                  </label>

                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    value={form.quantity}
                    onChange={handleChange}
                    placeholder="Quantity"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                {/* Status */}

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Status
                  </label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  >

                    <option value="Completed">
                      Completed
                    </option>

                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>

                  </select>
                </div>

              </div>

              {/* PRODUCT INFO */}

              {selectedProduct && (
                <div className="mt-5 bg-blue-50 border border-blue-100 rounded-xl p-4">

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                    <div>

                      <p className="font-semibold text-blue-800">
                        {selectedProduct.name}
                      </p>

                      <p className="text-sm text-blue-600 mt-1">
                        Price: ${selectedProduct.price}
                      </p>

                      <p className="text-sm text-blue-600">
                        Available Stock:{" "}
                        {selectedProduct.stock}
                      </p>

                    </div>

                    <div className="text-right">

                      <p className="text-sm text-blue-600">
                        Total
                      </p>

                      <p className="text-xl font-bold text-blue-800">
                        ${total.toLocaleString()}
                      </p>

                    </div>

                  </div>

                </div>
              )}

              {/* BUTTONS */}

              <div className="flex gap-3 mt-5">

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
                >
                  Create Sale
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-5 py-3 rounded-xl font-semibold transition"
                >
                  Cancel
                </button>

              </div>

            </form>
          )}

          {/* SEARCH */}

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search orders..."
              className="w-full max-w-md px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />

          </div>

          {/* TABLE */}

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-50 border-b border-slate-200">

                  <tr>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Order ID
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Customer
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Product
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Quantity
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Total
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Date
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

                  {filteredSales.length > 0 ? (

                    filteredSales.map((sale) => (

                      <tr
                        key={sale.id}
                        className="hover:bg-slate-50 transition"
                      >

                        <td className="px-6 py-4">
                          <span className="font-semibold text-blue-600">
                            {sale.id}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm font-medium text-slate-700">
                          {sale.customer}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500">
                          {sale.product}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {sale.quantity}
                        </td>

                        <td className="px-6 py-4 text-sm font-semibold text-slate-700">
                          $
                          {Number(
                            sale.total
                          ).toLocaleString()}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500">
                          {sale.date}
                        </td>

                        <td className="px-6 py-4">

                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              sale.status === "Completed"
                                ? "bg-green-100 text-green-700"
                                : sale.status === "Pending"
                                ? "bg-orange-100 text-orange-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {sale.status}
                          </span>

                        </td>

                        {/* DELETE */}

                        <td className="px-6 py-4">

                          <button
                            onClick={() =>
                              handleDeleteSale(
                                sale.id
                              )
                            }
                            className="text-red-500 hover:text-red-700 text-sm font-medium"
                          >
                            Delete
                          </button>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>

                      <td
                        colSpan="8"
                        className="text-center py-10 text-slate-500"
                      >
                        No sales found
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

export default Sales;
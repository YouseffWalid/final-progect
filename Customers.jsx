import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";

function Customers() {
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Ahmed Mohamed",
      email: "ahmed@gmail.com",
      phone: "01012345678",
      purchases: 2500,
      status: "Active",
    },
    {
      id: 2,
      name: "Mohamed Ali",
      email: "mohamed@gmail.com",
      phone: "01123456789",
      purchases: 1850,
      status: "Active",
    },
    {
      id: 3,
      name: "Omar Hassan",
      email: "omar@gmail.com",
      phone: "01234567890",
      purchases: 950,
      status: "Active",
    },
    {
      id: 4,
      name: "Youssef Adel",
      email: "youssef@gmail.com",
      phone: "01512345678",
      purchases: 3200,
      status: "Inactive",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    purchases: "",
    status: "Active",
  });

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase())
  );

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone) {
      return;
    }

    if (editingId) {
      setCustomers(
        customers.map((customer) =>
          customer.id === editingId
            ? {
                ...customer,
                ...form,
                purchases: Number(form.purchases) || 0,
              }
            : customer
        )
      );
    } else {
      setCustomers([
        ...customers,
        {
          id: Date.now(),
          ...form,
          purchases: Number(form.purchases) || 0,
        },
      ]);
    }

    setForm({
      name: "",
      email: "",
      phone: "",
      purchases: "",
      status: "Active",
    });

    setEditingId(null);
    setShowForm(false);
  }

  function handleEdit(customer) {
    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      purchases: customer.purchases,
      status: customer.status,
    });

    setEditingId(customer.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    setCustomers(customers.filter((customer) => customer.id !== id));
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">

      <Sidebar />

      <main className="flex-1 min-w-0">

       <Navbar
  title="Customers"
  description="Manage your customers and customer relationships"
/>

        <main className="p-6 md:p-8">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Customer List
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                View and manage all customers
              </p>
            </div>

            <button
              onClick={() => {
                setEditingId(null);

                setForm({
                  name: "",
                  email: "",
                  phone: "",
                  purchases: "",
                  status: "Active",
                });

                setShowForm(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold"
            >
              + Add Customer
            </button>

          </div>

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6"
            >

              <h2 className="text-lg font-bold text-slate-800 mb-5">
                {editingId ? "Edit Customer" : "Add Customer"}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
                />

                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
                />

                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
                />

                <input
                  name="purchases"
                  type="number"
                  value={form.purchases}
                  onChange={handleChange}
                  placeholder="Total Purchases"
                  className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
                />

              </div>

              <div className="flex gap-3 mt-5">

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold"
                >
                  {editingId ? "Update Customer" : "Add Customer"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-slate-200 text-slate-700 px-5 py-3 rounded-xl font-semibold"
                >
                  Cancel
                </button>

              </div>

            </form>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
              className="w-full max-w-md px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
            />

          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-50 border-b border-slate-200">

                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Customer
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Email
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Phone
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Total Purchases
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

                  {filteredCustomers.map((customer) => (

                    <tr
                      key={customer.id}
                      className="hover:bg-slate-50"
                    >

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-semibold">
                            {customer.name.charAt(0)}
                          </div>

                          <span className="font-semibold text-slate-700">
                            {customer.name}
                          </span>

                        </div>

                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {customer.email}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {customer.phone}
                      </td>

                      <td className="px-6 py-4 text-sm font-semibold text-slate-700">
                        ${customer.purchases}
                      </td>

                      <td className="px-6 py-4">

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            customer.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {customer.status}
                        </span>

                      </td>

                      <td className="px-6 py-4">

                        <button
                          onClick={() => handleEdit(customer)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium mr-4"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(customer.id)}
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

        </main>

      </main>

    </div>
  );
}

export default Customers;
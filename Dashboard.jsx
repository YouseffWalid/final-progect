import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import StatCard from "../Components/StatCard";
import { useApp } from "../Context/AppContext";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function Dashboard() {
  const { products, sales } = useApp();

  // =========================
  // SALES DATA
  // =========================
  const completedSales = sales.filter((sale) => sale.status === "Completed");
  const pendingSales = sales.filter((sale) => sale.status === "Pending");
  const cancelledSales = sales.filter((sale) => sale.status === "Cancelled");

  const totalSales = completedSales.reduce(
    (sum, sale) => sum + Number(sale.total),
    0
  );

  const totalOrders = sales.length;

  // =========================
  // PRODUCTS DATA
  // =========================
  const totalProducts = products.length;
  const totalStock = products.reduce(
    (sum, product) => sum + Number(product.stock),
    0
  );

  const maxStock = totalStock + 100;
  const stockPercentage =
    maxStock > 0 ? Math.min(Math.round((totalStock / maxStock) * 100), 100) : 0;

  const completedPercentage =
    totalOrders > 0
      ? Math.round((completedSales.length / totalOrders) * 100)
      : 0;

  const pendingCount = pendingSales.length;
  const outOfStockCount = products.filter(
    (product) => Number(product.stock) === 0
  ).length;

  const uniqueCustomers = new Set(sales.map((sale) => sale.customer)).size;
  const recentSales = [...sales].reverse().slice(0, 5);

  // =========================
  // CHART DATA
  // =========================
  const orderStatusData = [
    { name: "Completed", value: completedSales.length, color: "#10b981" },
    { name: "Pending", value: pendingSales.length, color: "#f59e0b" },
    { name: "Cancelled", value: cancelledSales.length, color: "#f43f5e" },
  ].filter((item) => item.value > 0);

  const salesByCustomer = Object.entries(
    sales.reduce((acc, sale) => {
      acc[sale.customer] = (acc[sale.customer] || 0) + Number(sale.total);
      return acc;
    }, {})
  )
    .map(([name, total]) => ({ name, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Navbar title="Dashboard" description="Welcome back, Admin" />

        <div className="p-5 md:p-8 space-y-8">

          {/* =========================
              STATISTICS
          ========================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <StatCard
              title="Total Sales"
              value={`$${totalSales.toLocaleString()}`}
              change={`${completedSales.length} completed sales`}
              icon="$"
            />
            <StatCard
              title="Products"
              value={totalProducts.toLocaleString()}
              change={`${totalStock} items in stock`}
              icon="▦"
            />
            <StatCard
              title="Customers"
              value={uniqueCustomers.toLocaleString()}
              change="Unique customers"
              icon="♙"
            />
            <StatCard
              title="Orders"
              value={totalOrders.toLocaleString()}
              change={`${completedPercentage}% completed`}
              icon="🛒"
            />
          </div>

          {/* =========================
              CHARTS SECTION
          ========================= */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            {/* Order Status Pie Chart */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
              <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-800">
                  Orders Status
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  Distribution of order statuses
                </p>
              </div>

              {orderStatusData.length > 0 ? (
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={orderStatusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={100}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {orderStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) => [`${value} orders`, "Count"]}
                      />
                      <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-72 flex items-center justify-center text-slate-400">
                  No data available
                </div>
              )}
            </div>

            {/* Top Customers Bar Chart */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
              <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-800">
                  Top Customers
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  Highest spending customers
                </p>
              </div>

              {salesByCustomer.length > 0 ? (
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={salesByCustomer} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis
                        dataKey="name"
                        tick={{ fontSize: 12, fill: "#64748b" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 12, fill: "#64748b" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        formatter={(value) => [`$${value.toLocaleString()}`, "Total"]}
                        contentStyle={{
                          borderRadius: "12px",
                          border: "1px solid #e2e8f0",
                        }}
                      />
                      <Bar
                        dataKey="total"
                        fill="#6366f1"
                        radius={[8, 8, 0, 0]}
                        barSize={36}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-72 flex items-center justify-center text-slate-400">
                  No data available
                </div>
              )}
            </div>
          </div>

          {/* =========================
              BOTTOM SECTION
          ========================= */}
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

            {/* Recent Orders */}
            <div className="xl:col-span-3 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-slate-50 to-white">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Recent Orders
                  </h2>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Latest sales transactions
                  </p>
                </div>
                <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full">
                  {recentSales.length} Orders
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {recentSales.length > 0 ? (
                  recentSales.map((sale) => {
                    const isCompleted = sale.status === "Completed";
                    const isPending = sale.status === "Pending";

                    return (
                      <div
                        key={sale.id}
                        className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-lg ${
                              isCompleted
                                ? "bg-emerald-100 text-emerald-600"
                                : isPending
                                ? "bg-amber-100 text-amber-600"
                                : "bg-rose-100 text-rose-600"
                            }`}
                          >
                            $
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              Order #{sale.id}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {sale.customer}
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p
                            className={`text-sm font-bold ${
                              isCompleted
                                ? "text-emerald-600"
                                : isPending
                                ? "text-amber-600"
                                : "text-rose-600"
                            }`}
                          >
                            ${Number(sale.total).toLocaleString()}
                          </p>
                          <span
                            className={`inline-block mt-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                              isCompleted
                                ? "bg-emerald-50 text-emerald-700"
                                : isPending
                                ? "bg-amber-50 text-amber-700"
                                : "bg-rose-50 text-rose-700"
                            }`}
                          >
                            {sale.status}
                          </span>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="py-16 text-center text-slate-400">
                    No orders available
                  </div>
                )}
              </div>
            </div>

            {/* Quick Overview */}
            <div className="xl:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-slate-800">
                  Quick Overview
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  Current system statistics
                </p>
              </div>

              <div className="space-y-7">
                <div>
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-sm font-medium text-slate-600">
                      Products Stock
                    </span>
                    <span className="text-sm font-bold text-indigo-600">
                      {stockPercentage}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700"
                      style={{ width: `${stockPercentage}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-sm font-medium text-slate-600">
                      Completed Orders
                    </span>
                    <span className="text-sm font-bold text-emerald-600">
                      {completedPercentage}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700"
                      style={{ width: `${completedPercentage}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-sm font-medium text-slate-600">
                      Pending Orders
                    </span>
                    <span className="text-sm font-bold text-amber-600">
                      {pendingCount}
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-400 transition-all duration-700"
                      style={{
                        width: `${
                          totalOrders > 0 ? (pendingCount / totalOrders) * 100 : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-sm font-medium text-slate-600">
                      Out of Stock
                    </span>
                    <span className="text-sm font-bold text-rose-600">
                      {outOfStockCount}
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500 transition-all duration-700"
                      style={{
                        width: `${
                          products.length > 0
                            ? (outOfStockCount / products.length) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
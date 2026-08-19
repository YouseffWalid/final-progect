import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";
import { useApp } from "../Context/AppContext";

function Reports() {
  const { products, sales } = useApp();

  // Sales
  const completedSales = sales.filter(
    (sale) => sale.status === "Completed"
  );

  const pendingSales = sales.filter(
    (sale) => sale.status === "Pending"
  );

  const cancelledSales = sales.filter(
    (sale) => sale.status === "Cancelled"
  );

  // Total revenue
  const totalSales = completedSales.reduce(
    (sum, sale) => sum + Number(sale.total),
    0
  );

  // Orders
  const totalOrders = sales.length;

  const completedOrders = completedSales.length;
  const pendingOrders = pendingSales.length;
  const cancelledOrders = cancelledSales.length;

  // Products
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (sum, product) => sum + Number(product.stock),
    0
  );

  const lowStockProducts = products.filter(
    (product) =>
      Number(product.stock) > 0 &&
      Number(product.stock) <= 15
  ).length;

  const outOfStockProducts = products.filter(
    (product) => Number(product.stock) === 0
  ).length;

  // Best selling products
  const productSales = {};

  completedSales.forEach((sale) => {
    if (!productSales[sale.product]) {
      productSales[sale.product] = 0;
    }

    productSales[sale.product] += Number(sale.quantity);
  });

  const bestSellingProducts = Object.entries(productSales)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Percentage helper
  function getPercentage(value) {
    if (totalOrders === 0) return 0;

    return (value / totalOrders) * 100;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">

      <Sidebar />

      <main className="flex-1 min-w-0">

        <Navbar
          title="Reports"
          description="View your business performance and statistics"
        />

        <div className="p-6 md:p-8">

          {/* Header */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-800">
              Business Reports
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Overview of your sales and inventory performance
            </p>
          </div>

          {/* Sales Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

            {/* Total Sales */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">

              <p className="text-sm text-slate-500">
                Total Sales
              </p>

              <h3 className="text-2xl font-bold text-slate-800 mt-2">
                ${totalSales.toLocaleString()}
              </h3>

              <p className="text-sm text-green-600 mt-2">
                Completed sales
              </p>

            </div>

            {/* Total Orders */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">

              <p className="text-sm text-slate-500">
                Total Orders
              </p>

              <h3 className="text-2xl font-bold text-slate-800 mt-2">
                {totalOrders}
              </h3>

              <p className="text-sm text-blue-600 mt-2">
                All sales orders
              </p>

            </div>

            {/* Pending */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">

              <p className="text-sm text-slate-500">
                Pending Orders
              </p>

              <h3 className="text-2xl font-bold text-slate-800 mt-2">
                {pendingOrders}
              </h3>

              <p className="text-sm text-orange-600 mt-2">
                Needs attention
              </p>

            </div>

            {/* Cancelled */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">

              <p className="text-sm text-slate-500">
                Cancelled Orders
              </p>

              <h3 className="text-2xl font-bold text-slate-800 mt-2">
                {cancelledOrders}
              </h3>

              <p className="text-sm text-red-600 mt-2">
                Cancelled sales
              </p>

            </div>

          </div>

          {/* Inventory */}
          <div className="mb-8">

            <h2 className="text-lg font-bold text-slate-800 mb-4">
              Inventory Overview
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

              {/* Products */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">

                <p className="text-sm text-slate-500">
                  Total Products
                </p>

                <h3 className="text-2xl font-bold text-slate-800 mt-2">
                  {totalProducts}
                </h3>

                <p className="text-sm text-blue-600 mt-2">
                  Products in system
                </p>

              </div>

              {/* Stock */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">

                <p className="text-sm text-slate-500">
                  Total Stock
                </p>

                <h3 className="text-2xl font-bold text-slate-800 mt-2">
                  {totalStock}
                </h3>

                <p className="text-sm text-green-600 mt-2">
                  Items available
                </p>

              </div>

              {/* Low Stock */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">

                <p className="text-sm text-slate-500">
                  Low Stock
                </p>

                <h3 className="text-2xl font-bold text-slate-800 mt-2">
                  {lowStockProducts}
                </h3>

                <p className="text-sm text-orange-600 mt-2">
                  Products need attention
                </p>

              </div>

              {/* Out Of Stock */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">

                <p className="text-sm text-slate-500">
                  Out of Stock
                </p>

                <h3 className="text-2xl font-bold text-slate-800 mt-2">
                  {outOfStockProducts}
                </h3>

                <p className="text-sm text-red-600 mt-2">
                  Products unavailable
                </p>

              </div>

            </div>

          </div>

          {/* Bottom */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Best Selling */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

              <div className="p-6 border-b border-slate-200">

                <h2 className="text-lg font-bold text-slate-800">
                  Best Selling Products
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Products with the highest completed sales
                </p>

              </div>

              <div className="p-6">

                {bestSellingProducts.length > 0 ? (

                  <div className="space-y-4">

                    {bestSellingProducts.map(
                      ([productName, quantity], index) => (

                        <div
                          key={productName}
                          className="flex items-center justify-between"
                        >

                          <div className="flex items-center gap-3">

                            <div className="w-9 h-9 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold">
                              {index + 1}
                            </div>

                            <span className="font-medium text-slate-700">
                              {productName}
                            </span>

                          </div>

                          <span className="font-semibold text-slate-800">
                            {quantity} sold
                          </span>

                        </div>

                      )
                    )}

                  </div>

                ) : (

                  <p className="text-center text-slate-500 py-6">
                    No sales data available
                  </p>

                )}

              </div>

            </div>

            {/* Sales Status */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

              <div className="p-6 border-b border-slate-200">

                <h2 className="text-lg font-bold text-slate-800">
                  Sales Status
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Current status of all sales orders
                </p>

              </div>

              <div className="p-6 space-y-5">

                {/* Completed */}
                <div>

                  <div className="flex justify-between mb-2">

                    <span className="text-sm font-medium text-slate-600">
                      Completed
                    </span>

                    <span className="text-sm font-semibold text-green-600">
                      {completedOrders}
                    </span>

                  </div>

                  <div className="w-full bg-slate-100 rounded-full h-2">

                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{
                        width: `${getPercentage(
                          completedOrders
                        )}%`,
                      }}
                    />

                  </div>

                </div>

                {/* Pending */}
                <div>

                  <div className="flex justify-between mb-2">

                    <span className="text-sm font-medium text-slate-600">
                      Pending
                    </span>

                    <span className="text-sm font-semibold text-orange-600">
                      {pendingOrders}
                    </span>

                  </div>

                  <div className="w-full bg-slate-100 rounded-full h-2">

                    <div
                      className="bg-orange-500 h-2 rounded-full"
                      style={{
                        width: `${getPercentage(
                          pendingOrders
                        )}%`,
                      }}
                    />

                  </div>

                </div>

                {/* Cancelled */}
                <div>

                  <div className="flex justify-between mb-2">

                    <span className="text-sm font-medium text-slate-600">
                      Cancelled
                    </span>

                    <span className="text-sm font-semibold text-red-600">
                      {cancelledOrders}
                    </span>

                  </div>

                  <div className="w-full bg-slate-100 rounded-full h-2">

                    <div
                      className="bg-red-500 h-2 rounded-full"
                      style={{
                        width: `${getPercentage(
                          cancelledOrders
                        )}%`,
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

export default Reports;
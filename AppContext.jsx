import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {

  // =========================
  // PRODUCTS
  // =========================

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Laptop Pro",
      category: "Electronics",
      price: 1200,
      stock: 25,
      lowStockLimit: 15,
    },
    {
      id: 2,
      name: "Wireless Mouse",
      category: "Accessories",
      price: 45,
      stock: 80,
      lowStockLimit: 15,
    },
    {
      id: 3,
      name: "Keyboard Mechanical",
      category: "Accessories",
      price: 95,
      stock: 12,
      lowStockLimit: 15,
    },
    {
      id: 4,
      name: "Monitor 24 inch",
      category: "Electronics",
      price: 320,
      stock: 0,
      lowStockLimit: 10,
    },
    {
      id: 5,
      name: "USB-C Hub",
      category: "Accessories",
      price: 60,
      stock: 35,
      lowStockLimit: 15,
    },
  ]);

  // =========================
  // SALES / CUSTOMER ORDERS
  // =========================

  const [sales, setSales] = useState([
    {
      id: "#1001",
      customer: "Ahmed Mohamed",
      product: "Laptop Pro",
      quantity: 1,
      total: 1200,
      date: "01/08/2026",
      expectedDelivery: "2026-08-05",
      status: "Completed",
    },
    {
      id: "#1002",
      customer: "Mohamed Ali",
      product: "Wireless Mouse",
      quantity: 3,
      total: 135,
      date: "01/08/2026",
      expectedDelivery: "2026-08-06",
      status: "Completed",
    },
    {
      id: "#1003",
      customer: "Omar Hassan",
      product: "Keyboard Mechanical",
      quantity: 2,
      total: 190,
      date: "31/07/2026",
      expectedDelivery: "2026-08-04",
      status: "Pending",
    },
    {
      id: "#1004",
      customer: "Youssef Adel",
      product: "Monitor 24 inch",
      quantity: 2,
      total: 640,
      date: "30/07/2026",
      expectedDelivery: "2026-08-03",
      status: "Pending",
    },
    {
      id: "#1005",
      customer: "Ali Hassan",
      product: "USB-C Hub",
      quantity: 4,
      total: 240,
      date: "29/07/2026",
      expectedDelivery: "2026-08-02",
      status: "Cancelled",
    },
  ]);

  // =========================
  // SUPPLIERS
  // =========================

  const [suppliers, setSuppliers] = useState([
    {
      id: 1,
      name: "Tech Supplies Co.",
      contact: "Ahmed Hassan",
      email: "tech@example.com",
      phone: "01012345678",

      // المنتج المورد مسؤول عن توريده
      product: "Laptop Pro",

      // الكمية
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

  // =========================
  // SALES FUNCTIONS
  // =========================

  function addSale(newSale) {
    setSales((prevSales) => [
      ...prevSales,
      {
        ...newSale,
        id: `#${1001 + prevSales.length}`,
      },
    ]);
  }

  function deleteSale(id) {
    setSales((prevSales) =>
      prevSales.filter((sale) => sale.id !== id)
    );
  }

  // =========================
  // PRODUCT FUNCTIONS
  // =========================

  function addProduct(newProduct) {
    setProducts((prevProducts) => [
      ...prevProducts,
      {
        ...newProduct,
        id: Date.now(),
        lowStockLimit:
          Number(newProduct.lowStockLimit) || 15,
      },
    ]);
  }

  function updateProduct(updatedProduct) {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === updatedProduct.id
          ? {
              ...updatedProduct,
              lowStockLimit:
                Number(updatedProduct.lowStockLimit) || 15,
            }
          : product
      )
    );
  }

  function deleteProduct(id) {
    setProducts((prevProducts) =>
      prevProducts.filter(
        (product) => product.id !== id
      )
    );
  }

  // =========================
  // INVENTORY ALERTS
  // =========================

  const inventoryAlerts = products
    .filter(
      (product) =>
        product.stock <= product.lowStockLimit
    )
    .map((product) => ({
      id: `stock-${product.id}`,

      type:
        product.stock === 0
          ? "critical"
          : "warning",

      title:
        product.stock === 0
          ? "Out of Stock"
          : "Low Stock",

      message:
        product.stock === 0
          ? `${product.name} is out of stock.`
          : `${product.name} has only ${product.stock} units remaining.`,

      productId: product.id,
    }));

  // =========================
  // LATE CUSTOMER ORDERS
  // =========================

  const lateOrderAlerts = sales
    .filter((sale) => {
      if (
        sale.status === "Completed" ||
        sale.status === "Cancelled"
      ) {
        return false;
      }

      if (!sale.expectedDelivery) {
        return false;
      }

      return (
        new Date(sale.expectedDelivery) <
        new Date()
      );
    })
    .map((sale) => ({
      id: `order-${sale.id}`,

      type: "critical",

      title: "Customer Order Delayed",

      message:
        `${sale.product} order ${sale.id} for ` +
        `${sale.customer} is delayed. ` +
        `Expected delivery: ${sale.expectedDelivery}.`,

      saleId: sale.id,
      product: sale.product,
      customer: sale.customer,
    }));

  // =========================
  // LATE SUPPLIER DELIVERIES
  // =========================

  const supplierAlerts = suppliers
    .filter((supplier) => {
      if (
        supplier.status === "Completed" ||
        supplier.status === "Cancelled"
      ) {
        return false;
      }

      if (!supplier.expectedDelivery) {
        return false;
      }

      return (
        new Date(supplier.expectedDelivery) <
        new Date()
      );
    })
    .map((supplier) => ({
      id: `supplier-${supplier.id}`,

      type: "critical",

      title: "Supplier Delivery Delayed",

      message:
        `${supplier.name} has not delivered ` +
        `${supplier.product} yet. ` +
        `Expected delivery: ${supplier.expectedDelivery}.`,

      supplierId: supplier.id,
      supplier: supplier.name,
      product: supplier.product,
      quantity: supplier.quantity,
    }));

  // =========================
  // ALL ALERTS
  // =========================

  const alerts = [
    ...inventoryAlerts,
    ...lateOrderAlerts,
    ...supplierAlerts,
  ];

  // =========================
  // PROVIDER
  // =========================

  return (
    <AppContext.Provider
      value={{
        // Products
        products,
        addProduct,
        updateProduct,
        deleteProduct,

        // Sales
        sales,
        addSale,
        deleteSale,

        // Suppliers
        suppliers,
        setSuppliers,

        // Alerts
        inventoryAlerts,
        lateOrderAlerts,
        supplierAlerts,
        alerts,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
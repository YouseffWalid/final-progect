import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";
import { useApp } from "../Context/AppContext";

function Support() {
  const { products, sales } = useApp();

  // AI
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "ai",
      text: "Hello! 👋 I'm your SmartERP Assistant. Ask me about products, stock, sales, or orders.",
    },
  ]);

  // Contact Form
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [contactSent, setContactSent] = useState(false);

  // Tickets
  const [tickets] = useState([
    {
      id: "#T-1001",
      subject: "Inventory issue",
      status: "Open",
    },
    {
      id: "#T-1002",
      subject: "Order question",
      status: "In Progress",
    },
    {
      id: "#T-1003",
      subject: "Account settings",
      status: "Resolved",
    },
  ]);

  // FAQ
  const [openFaq, setOpenFaq] = useState(null);

  function getAIAnswer(question) {
    const q = question.toLowerCase().trim();

    // Find product
    const product = products.find((item) =>
      q.includes(item.name.toLowerCase())
    );

    // Product stock
    if (
      product &&
      (
        q.includes("موجود") ||
        q.includes("متوفر") ||
        q.includes("stock") ||
        q.includes("مخزون") ||
        q.includes("كمية") ||
        q.includes("available")
      )
    ) {
      if (product.stock === 0) {
        return `❌ ${product.name} غير متوفر حاليًا. المخزون = 0 قطعة.`;
      }

      return `✅ ${product.name} متوفر حاليًا، والكمية الموجودة في المخزون هي ${product.stock} قطعة.`;
    }

    // Product price
    if (
      product &&
      (
        q.includes("سعر") ||
        q.includes("price") ||
        q.includes("بكام")
      )
    ) {
      return `💰 سعر ${product.name} هو $${product.price}.`;
    }

    // Low stock
    if (
      q.includes("low stock") ||
      q.includes("مخزون قليل") ||
      q.includes("قربت تخلص") ||
      q.includes("ناقص")
    ) {
      const lowStock = products.filter(
        (item) => item.stock > 0 && item.stock <= 15
      );

      if (lowStock.length === 0) {
        return "✅ لا يوجد حاليًا منتجات بمخزون منخفض.";
      }

      return (
        "⚠️ المنتجات ذات المخزون المنخفض:\n\n" +
        lowStock
          .map((item) => `• ${item.name}: ${item.stock} قطعة`)
          .join("\n")
      );
    }

    // Out of stock
    if (
      q.includes("out of stock") ||
      q.includes("غير متوفر") ||
      q.includes("نفذ") ||
      q.includes("خلص")
    ) {
      const outOfStock = products.filter(
        (item) => item.stock === 0
      );

      if (outOfStock.length === 0) {
        return "✅ جميع المنتجات متوفرة حاليًا.";
      }

      return (
        "❌ المنتجات غير المتوفرة:\n\n" +
        outOfStock
          .map((item) => `• ${item.name}`)
          .join("\n")
      );
    }

    // Total products
    if (
      q.includes("عدد المنتجات") ||
      q.includes("كام منتج") ||
      q.includes("total products")
    ) {
      return `📦 يوجد حاليًا ${products.length} منتجات في النظام.`;
    }

    // Total stock
    if (
      q.includes("إجمالي المخزون") ||
      q.includes("اجمالي المخزون") ||
      q.includes("total stock")
    ) {
      const totalStock = products.reduce(
        (sum, item) => sum + Number(item.stock),
        0
      );

      return `📊 إجمالي الكمية الموجودة في المخزون هو ${totalStock} قطعة.`;
    }

    // Total orders
    if (
      q.includes("عدد الطلبات") ||
      q.includes("كام طلب") ||
      q.includes("total orders")
    ) {
      return `🛒 إجمالي عدد الطلبات في النظام هو ${sales.length} طلب.`;
    }

    // Completed orders
    if (
      q.includes("المبيعات المكتملة") ||
      q.includes("الطلبات المكتملة") ||
      q.includes("completed sales")
    ) {
      const completed = sales.filter(
        (sale) => sale.status === "Completed"
      );

      return `✅ عدد الطلبات المكتملة هو ${completed.length} طلب.`;
    }

    // Total sales
    if (
      q.includes("إجمالي المبيعات") ||
      q.includes("اجمالي المبيعات") ||
      q.includes("total sales")
    ) {
      const total = sales
        .filter((sale) => sale.status === "Completed")
        .reduce(
          (sum, sale) => sum + Number(sale.total),
          0
        );

      return `💰 إجمالي المبيعات المكتملة هو $${total.toLocaleString()}.`;
    }

    // Order search
    const order = sales.find(
      (sale) =>
        q.includes(sale.id.toLowerCase()) ||
        q.includes(sale.customer.toLowerCase())
    );

    if (
      order &&
      (
        q.includes("طلب") ||
        q.includes("order") ||
        q.includes("حالة") ||
        q.includes("status")
      )
    ) {
      return `🛒 الطلب ${order.id} للعميل ${order.customer} حالته حاليًا: ${order.status}.`;
    }

    // Help
    if (
      q.includes("مساعدة") ||
      q.includes("help") ||
      q.includes("ممكن تعمل ايه") ||
      q.includes("what can you do")
    ) {
      return `🤖 أقدر أساعدك في:

• معرفة توفر المنتجات
• معرفة كمية المخزون
• معرفة أسعار المنتجات
• معرفة المنتجات ذات المخزون المنخفض
• معرفة المنتجات غير المتوفرة
• معرفة إجمالي المبيعات
• معرفة عدد الطلبات
• معرفة حالة الطلبات

مثال:
"هل Laptop Pro موجود؟"`;
    }

    return `🤔 مش قادر أفهم السؤال بالشكل ده.

جرب تسألني مثلًا:

• هل Laptop Pro موجود؟
• كام كمية Wireless Mouse؟
• إيه المنتجات اللي قربت تخلص؟
• إيه المنتجات غير المتوفرة؟
• كام إجمالي المبيعات؟
• كام عدد الطلبات؟`;
  }

  function handleAISubmit(e) {
    e.preventDefault();

    if (!message.trim()) return;

    const userMessage = message.trim();
    const answer = getAIAnswer(userMessage);

    setChatMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
      {
        sender: "ai",
        text: answer,
      },
    ]);

    setMessage("");
  }

  function handleContactChange(e) {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value,
    });
  }

  function handleContactSubmit(e) {
    e.preventDefault();

    if (
      !contactForm.name ||
      !contactForm.email ||
      !contactForm.subject ||
      !contactForm.message
    ) {
      return;
    }

    setContactSent(true);

    setContactForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => {
      setContactSent(false);
    }, 4000);
  }

  const faqs = [
    {
      question: "How do I add a new product?",
      answer:
        "Go to the Products page, click Add Product, enter the product information, then click Add Product.",
    },
    {
      question: "How does inventory update?",
      answer:
        "Inventory is automatically reduced when a completed sale is created.",
    },
    {
      question: "How can I check an order?",
      answer:
        "You can check orders from the Sales page or ask the SmartERP Assistant about a specific order.",
    },
    {
      question: "Can I edit product information?",
      answer:
        "Yes. Go to Products and click Edit next to the product you want to modify.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <main className="flex-1 min-w-0">

        <Navbar
          title="Support & Contact"
          description="Get help and contact our support team"
        />

        <div className="p-6 md:p-8">

          {/* Page Header */}
          <div className="mb-8">

            <h2 className="text-2xl font-bold text-slate-800">
              Support & Contact
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Get assistance, ask questions, or contact our support team
            </p>

          </div>

          {/* AI + Contact */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

            {/* AI Assistant */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

              <div className="p-5 bg-slate-950 text-white">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center text-xl">
                    🤖
                  </div>

                  <div>
                    <h3 className="font-bold">
                      SmartERP AI Assistant
                    </h3>

                    <p className="text-xs text-slate-400">
                      Ask about your business data
                    </p>
                  </div>

                </div>

              </div>

              {/* Messages */}
              <div className="h-80 overflow-y-auto p-5 bg-slate-50 space-y-4">

                {chatMessages.map((item, index) => (

                  <div
                    key={index}
                    className={`flex ${
                      item.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >

                    <div
                      className={`max-w-[85%] px-4 py-3 rounded-2xl whitespace-pre-line text-sm ${
                        item.sender === "user"
                          ? "bg-blue-600 text-white rounded-br-md"
                          : "bg-white text-slate-700 border border-slate-200 rounded-bl-md"
                      }`}
                    >
                      {item.text}
                    </div>

                  </div>

                ))}

              </div>

              {/* AI Input */}
              <form
                onSubmit={handleAISubmit}
                className="p-4 border-t border-slate-200"
              >

                <div className="flex gap-2">

                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about products, stock, sales..."
                    className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500"
                  />

                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
                  >
                    Send
                  </button>

                </div>

              </form>

            </div>

            {/* Contact Support */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

              <div className="mb-5">

                <h3 className="text-lg font-bold text-slate-800">
                  Contact Support
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Send us a message and our support team will get back to you.
                </p>

              </div>

              {contactSent && (
                <div className="mb-5 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
                  ✅ Your message has been sent successfully.
                </div>
              )}

              <form
                onSubmit={handleContactSubmit}
                className="space-y-4"
              >

                <input
                  name="name"
                  value={contactForm.name}
                  onChange={handleContactChange}
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500"
                />

                <input
                  name="email"
                  type="email"
                  value={contactForm.email}
                  onChange={handleContactChange}
                  placeholder="Email Address"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500"
                />

                <input
                  name="subject"
                  value={contactForm.subject}
                  onChange={handleContactChange}
                  placeholder="Subject"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500"
                />

                <textarea
                  name="message"
                  value={contactForm.message}
                  onChange={handleContactChange}
                  placeholder="How can we help you?"
                  rows="5"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none resize-none focus:bg-white focus:border-blue-500"
                />

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

          {/* Support Tickets */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">

            <div className="p-6 border-b border-slate-200">

              <h3 className="text-lg font-bold text-slate-800">
                Support Tickets
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Track your recent support requests
              </p>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-50">

                  <tr>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Ticket
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Subject
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Status
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-slate-100">

                  {tickets.map((ticket) => (

                    <tr
                      key={ticket.id}
                      className="hover:bg-slate-50"
                    >

                      <td className="px-6 py-4 text-sm font-semibold text-blue-600">
                        {ticket.id}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-700">
                        {ticket.subject}
                      </td>

                      <td className="px-6 py-4">

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            ticket.status === "Open"
                              ? "bg-red-100 text-red-700"
                              : ticket.status === "In Progress"
                              ? "bg-orange-100 text-orange-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {ticket.status}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* FAQ */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">

            <div className="mb-6">

              <h3 className="text-lg font-bold text-slate-800">
                Frequently Asked Questions
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Find quick answers to common questions
              </p>

            </div>

            <div className="space-y-3">

              {faqs.map((faq, index) => (

                <div
                  key={index}
                  className="border border-slate-200 rounded-xl overflow-hidden"
                >

                  <button
                    onClick={() =>
                      setOpenFaq(
                        openFaq === index ? null : index
                      )
                    }
                    className="w-full flex items-center justify-between text-left px-5 py-4 hover:bg-slate-50 transition"
                  >

                    <span className="font-semibold text-slate-700">
                      {faq.question}
                    </span>

                    <span className="text-blue-600 text-lg">
                      {openFaq === index ? "−" : "+"}
                    </span>

                  </button>

                  {openFaq === index && (

                    <div className="px-5 pb-5 text-sm text-slate-500 leading-6">
                      {faq.answer}
                    </div>

                  )}

                </div>

              ))}

            </div>

          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {/* Email */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

              <div className="w-11 h-11 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl mb-4">
                ✉
              </div>

              <h3 className="font-bold text-slate-800">
                Email Support
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                support@smarterp.com
              </p>

            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

              <div className="w-11 h-11 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-xl mb-4">
                ☎
              </div>

              <h3 className="font-bold text-slate-800">
                Phone Support
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                +20 100 000 0000
              </p>

            </div>

            {/* Working Hours */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

              <div className="w-11 h-11 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center text-xl mb-4">
                ◷
              </div>

              <h3 className="font-bold text-slate-800">
                Working Hours
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                Sunday - Thursday
              </p>

              <p className="text-sm text-slate-500">
                9:00 AM - 6:00 PM
              </p>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Support;
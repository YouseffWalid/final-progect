import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuClass = ({ isActive }) =>
    `block px-4 py-3 rounded-xl transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <aside className="hidden md:flex w-64 bg-slate-950 text-white flex-col">

      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-slate-800">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-lg">
          S
        </div>

        <h1 className="text-xl font-bold ml-3">
          SmartERP
        </h1>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4">

        <p className="text-xs text-slate-500 uppercase font-semibold px-3 mb-3">
          Main Menu
        </p>

        <div className="space-y-2">

          <NavLink to="/dashboard" className={menuClass}>
            ▣ Dashboard
          </NavLink>

          <NavLink to="/products" className={menuClass}>
            ▤ Products
          </NavLink>

          <NavLink to="/customers" className={menuClass}>
            ♙ Customers
          </NavLink>

          <NavLink to="/suppliers" className={menuClass}>
            ▱ Suppliers
          </NavLink>

          <NavLink to="/sales" className={menuClass}>
            ▣ Sales
          </NavLink>

          <NavLink to="/reports" className={menuClass}>
            ◫ Reports
          </NavLink>

        </div>

        {/* Support */}
        <p className="text-xs text-slate-500 uppercase font-semibold px-3 mt-8 mb-3">
          Support
        </p>

        <NavLink to="/support" className={menuClass}>
          🤖 AI Assistant
        </NavLink>

        {/* Settings */}
        <p className="text-xs text-slate-500 uppercase font-semibold px-3 mt-8 mb-3">
          System
        </p>

        <NavLink to="/settings" className={menuClass}>
          ⚙ Settings
        </NavLink>

      </nav>

      {/* Admin */}
      <div className="p-4 border-t border-slate-800">

        <div className="flex items-center gap-3">

          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-semibold">
            A
          </div>

          <div>
            <p className="text-sm font-semibold">
              Admin User
            </p>

            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;
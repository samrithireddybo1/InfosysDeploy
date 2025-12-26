import { NavLink } from "react-router-dom";
import ThemeSwitcher from "../components/ThemeSwitcher";
import { useCart } from "../context/CartContext";

const CustomerLayout = ({ children }) => {
  const {cart}=useCart();
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-lg">
        <div className="p-6 text-xl font-bold text-green-600">
          🌿 FarmXChain
        </div>

        <nav className="flex flex-col gap-2 px-4">
          <NavLink
            to="/customer/products"
            className={({ isActive }) =>
              `p-3 rounded-lg ${
                isActive
                  ? "bg-green-600 text-white"
                  : "hover:bg-green-100 dark:hover:bg-gray-700"
              }`
            }
          >
            🛒 Products
          </NavLink>

          <NavLink
            to="/customer/orders"
            className={({ isActive }) =>
              `p-3 rounded-lg ${
                isActive
                  ? "bg-green-600 text-white"
                  : "hover:bg-green-100 dark:hover:bg-gray-700"
              }`
            }
          >
            📦 My Orders
          </NavLink>
          <NavLink
            to="/customer/cart"
            className={({ isActive }) =>
              `relative p-3 rounded-lg ${
                isActive ? "bg-green-600 text-white" : "hover:bg-green-100 dark:hover:bg-gray-700"
                    }`
                  }
          >
            🛒 Cart
          {cart.length > 0 && (
            <span className="absolute top-2 right-3 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
            {cart.length}
            </span>
            )}
          </NavLink>

          <NavLink
            to="/customer/profile"
            className={({ isActive }) =>
              `p-3 rounded-lg ${
                isActive
                  ? "bg-green-600 text-white"
                  : "hover:bg-green-100 dark:hover:bg-gray-700"
              }`
            }
          >
            👤 Profile
          </NavLink>
          
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1">
        
        {/* Top Navbar */}
        <header className="bg-white dark:bg-gray-800 shadow px-6 py-4 flex justify-between items-center">
          <h1 className="text-lg font-semibold">
            Customer Dashboard
          </h1>

          <div className="flex items-center gap-4">
            {/* ✅ THEME SWITCHER ADDED HERE */}
            <ThemeSwitcher />

            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = "/login";
              }}
              className="text-red-600 font-medium hover:underline"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};

export default CustomerLayout;

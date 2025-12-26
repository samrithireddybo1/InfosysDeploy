import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";

/* Farmer Pages */
import Dashboard from "./pages/Farmer/Dashboard";
import Addcrop from "./pages/Farmer/Addcrop";
import Mycrops from "./pages/Farmer/Mycrops";
import Orders from "./pages/Farmer/Orders";
import Alerts from "./pages/Farmer/Alerts";
import Analytics from "./pages/Farmer/Analytics";

/* Customer Pages */
import Products from "./pages/Customer/Products";
import MyOrders from "./pages/Customer/MyOrders";
import Profile from "./pages/Customer/Profile";
import Cart from "./pages/Customer/Cart";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  const role = localStorage.getItem("role"); // "farmer" | "customer"

  return (
    <BrowserRouter>
      <Routes>
        {/* Default */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Login */}
        <Route
          path="/login"
          element={<Login setIsAuthenticated={setIsAuthenticated} />}
        />

        {/* ================= FARMER ROUTES ================= */}
        {isAuthenticated && role === "farmer" && (
          <>
            <Route path="/farmer/dashboard" element={<Dashboard />} />
            <Route path="/farmer/add-crop" element={<Addcrop />} />
            <Route path="/farmer/my-crops" element={<Mycrops />} />
            <Route path="/farmer/orders" element={<Orders />} />
            <Route path="/farmer/alerts" element={<Alerts />} />
            <Route path="/farmer/analytics" element={<Analytics />} />
          </>
        )}

        {/* ================= CUSTOMER ROUTES ================= */}
        {isAuthenticated && role === "customer" && (
          <>
            <Route path="/customer/products" element={<Products />} />
            <Route path="/customer/cart" element={<Cart />} />
            <Route path="/customer/orders" element={<MyOrders />} />
            <Route path="/customer/profile" element={<Profile />} />
          </>
        )}

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

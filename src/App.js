import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";

// Farmer Pages
import Dashboard from "./pages/Farmer/Dashboard";
import Addcrop from "./pages/Farmer/Addcrop";
import Mycrops from "./pages/Farmer/Mycrops";
import Orders from "./pages/Farmer/Orders";
import Analytics from "./pages/Farmer/Analytics";
import Alerts from "./pages/Farmer/Alerts";
import AIAdvisor from "./pages/Farmer/AIAdvisor"; // ✅ Added missing import

// Customer Pages
import Products from "./pages/Customer/Products";
import Cart from "./pages/Customer/Cart";
import MyOrders from "./pages/Customer/MyOrders";
import Profile from "./pages/Customer/Profile";
import CustomerDashboard from "./pages/Customer/Dashboard";
import OrderDetails from "./pages/Customer/OrderDetails";

//Distributor pages
import DistributorDashboard from "./pages/Distributor/Dashboard";
import DistributorOrders from "./pages/Distributor/Orders";
import DistributorProducts from "./pages/Distributor/Orders"

// Components
import ProtectedRoute from "./components/ProtectedRoute";
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <BrowserRouter>
        <Toaster position="top-right" />
      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />

        {/* Farmer Routes */}
        <Route path="/farmer/dashboard" element={
          <ProtectedRoute role="farmer"> <Dashboard /> </ProtectedRoute>
        } />
        <Route path="/farmer/add-crop" element={
          <ProtectedRoute role="farmer"> <Addcrop /> </ProtectedRoute>
        } />
        <Route path="/farmer/my-crops" element={
          <ProtectedRoute role="farmer"> <Mycrops /> </ProtectedRoute>
        } />
        <Route path="/farmer/orders" element={
          <ProtectedRoute role="farmer"> <Orders /> </ProtectedRoute>
        } />
        <Route path="/farmer/analytics" element={
          <ProtectedRoute role="farmer"> <Analytics /> </ProtectedRoute>
        } />
        <Route path="/farmer/ai-advisor" element={
          <ProtectedRoute role="farmer"> <AIAdvisor /> </ProtectedRoute>
        } />
        <Route path="/farmer/alerts" element={
          <ProtectedRoute role="farmer"> <Alerts /> </ProtectedRoute>
        } />

        {/* Customer Routes */}
        <Route path="/customer/dashboard" element={
          <ProtectedRoute role="customer"> <CustomerDashboard /> </ProtectedRoute>
        } />
        <Route path="/customer/products" element={
          <ProtectedRoute role="customer"> <Products /> </ProtectedRoute>
        } />
        <Route path="/customer/cart" element={
          <ProtectedRoute role="customer"> <Cart /> </ProtectedRoute>
        } />
        <Route path="/customer/orders" element={
          <ProtectedRoute role="customer"> <MyOrders /> </ProtectedRoute>
        } />
        <Route path="/customer/orders/:id" element={
          <ProtectedRoute role="customer"> <OrderDetails /> </ProtectedRoute>
        } />
        <Route path="/customer/profile" element={
          <ProtectedRoute role="customer"> <Profile /> </ProtectedRoute>
        } />

        <Route path="/distributor/dashboard"
  element={<ProtectedRoute role="distributor"><DistributorDashboard /></ProtectedRoute>}
/>

<Route path="/distributor/products"
  element={<ProtectedRoute role="distributor"><DistributorProducts /></ProtectedRoute>}
/>

<Route path="/distributor/orders"
  element={<ProtectedRoute role="distributor"><DistributorOrders /></ProtectedRoute>}
/>


        {/* Catch all */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
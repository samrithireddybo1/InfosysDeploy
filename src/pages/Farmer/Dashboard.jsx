import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Farmerlayout from "../../Layouts/Farmerlayout";
import Statcard from "../../components/Statcard";
import API from "../../api/api";
// ✅ Import the new component
import SmartAdvisor from "./SmartAdvisor"; 

const Dashboard = () => {
  const [farmer, setFarmer] = useState(null);
  const [stats, setStats] = useState({
    totalSales: 0,
    activeCrops: 0,
    ordersToday: 0,
    lowStock: 0
  });
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const userRes = await API.get("/api/users/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setFarmer(userRes.data);

        const orderRes = await API.get("/api/orders/farmer", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const orders = orderRes.data || [];

        const productRes = await API.get("/api/products/my", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const crops = productRes.data || [];

        const todayStr = new Date().toLocaleDateString();
        
        const revenue = orders
          .filter(o => o.status !== "REJECTED" && o.status !== "CANCELLED")
          .reduce((acc, curr) => acc + curr.totalPrice, 0);

        const todayCount = orders.filter(o => 
          new Date(o.createdAt).toLocaleDateString() === todayStr
        ).length;

        const lowStockCount = crops.filter(c => c.quantity < 10).length;

        setStats({
          totalSales: revenue,
          activeCrops: crops.length,
          ordersToday: todayCount,
          lowStock: lowStockCount
        });

      } catch (err) {
        console.error("Dashboard synchronization error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [token]);

  return (
    <Farmerlayout>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          Welcome, {farmer?.name || "Farmer"} 👨‍🌾
        </h1>
        <p className="text-gray-500 text-sm">
          Farmer ID: {farmer?.id || "—"} | Account: <span className="text-green-600 font-bold uppercase text-[10px]">Active</span>
        </p>
      </div>

      {loading ? (
        <div className="bg-white dark:bg-gray-800 p-10 rounded-xl shadow text-center text-gray-500 animate-pulse">
          Fetching live farm analytics...
        </div>
      ) : (
        <>
          {/* ✅ New Layout Grid: Stats (left) and Advisor (right) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            
            {/* Left Side (Stats) */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Statcard
                title="Total Sales"
                value={`₹${stats.totalSales.toLocaleString()}`}
                icon="💰"
                color="border-green-500"
              />
              <Statcard
                title="Active Crops"
                value={stats.activeCrops.toString()}
                icon="🌾"
                color="border-emerald-500"
              />
              <Statcard
                title="Orders Today"
                value={stats.ordersToday.toString()}
                icon="📦"
                color="border-blue-500"
              />
              <Statcard
                title="Low Stock Alert"
                value={stats.lowStock.toString()}
                icon="⚠️"
                color="border-red-500"
              />
            </div>

            {/* Right Side (AI Advisor) */}
            <div className="lg:col-span-1">
              <SmartAdvisor />
            </div>
          </div>

          {/* Quick Action Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/farmer/add-crop" className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 hover:shadow-lg transition group border-b-4 border-transparent hover:border-green-500">
              <h3 className="text-lg font-semibold mb-2 dark:text-white group-hover:text-green-600">
                ➕ Add New Crop
              </h3>
              <p className="text-gray-500 text-sm">
                List new harvests with price and AI quality scores.
              </p>
            </Link>

            <Link to="/farmer/my-crops" className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 hover:shadow-lg transition group border-b-4 border-transparent hover:border-emerald-500">
              <h3 className="text-lg font-semibold mb-2 dark:text-white group-hover:text-emerald-600">
                🌾 My Warehouse
              </h3>
              <p className="text-gray-500 text-sm">
                Manage your stock of {stats.activeCrops} listed products.
              </p>
            </Link>

            <Link to="/farmer/orders" className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 hover:shadow-lg transition group border-b-4 border-transparent hover:border-blue-500">
              <h3 className="text-lg font-semibold mb-2 dark:text-white group-hover:text-blue-600">
                📦 Manage Orders
              </h3>
              <p className="text-gray-500 text-sm">
                View current customer requests and shipping status.
              </p>
            </Link>
          </div>
        </>
      )}
    </Farmerlayout>
  );
};

export default Dashboard;
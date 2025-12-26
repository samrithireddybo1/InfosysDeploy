import { useEffect, useState } from "react";
import Farmerlayout from "../../Layouts/Farmerlayout";
import Statcard from "../../components/Statcard";
import API from "../../api/api";

const Dashboard = () => {
  const [farmer, setFarmer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/user/me")
      .then((res) => {
        setFarmer(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load farmer profile", err);
        setLoading(false);
      });
  }, []);

  return (
    <Farmerlayout>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome, {farmer?.name || "Farmer"} 👨‍🌾
        </h1>
        <p className="text-gray-500 text-sm">
          Farmer ID: {farmer?.id || "—"}
        </p>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="bg-white p-10 rounded-xl shadow text-center text-gray-500">
          Loading dashboard...
        </div>
      ) : (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Statcard
              title="Total Sales"
              value="₹0"
              icon="💰"
              color="border-green-500"
            />

            <Statcard
              title="Active Crops"
              value="0"
              icon="🌾"
              color="border-emerald-500"
            />

            <Statcard
              title="Orders Today"
              value="0"
              icon="📦"
              color="border-blue-500"
            />

            <Statcard
              title="Expiring Soon"
              value="0"
              icon="⏳"
              color="border-red-500"
            />
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold mb-2">
                ➕ Add New Crop
              </h3>
              <p className="text-gray-500 text-sm">
                Upload a new crop with images, pricing, and AI freshness.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold mb-2">
                🌾 My Crops
              </h3>
              <p className="text-gray-500 text-sm">
                View and manage all your uploaded crops.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-semibold mb-2">
                🤖 Smart Crop Advisor
              </h3>
              <p className="text-gray-500 text-sm">
                Upload crop images to get disease and care advice.
              </p>
            </div>
          </div>
        </>
      )}
    </Farmerlayout>
  );
};

export default Dashboard;

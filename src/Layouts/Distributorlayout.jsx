import { Link } from "react-router-dom";

const DistributorLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-green-700 text-white p-6">
        <h2 className="text-2xl font-black mb-8">Distributor</h2>

        <nav className="space-y-4">
          <Link to="/distributor/dashboard">📊 Dashboard</Link>
          <Link to="/distributor/products">📦 Wholesale Market</Link>
          <Link to="/distributor/orders">🚚 My Orders</Link>
        </nav>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  );
};

export default DistributorLayout;

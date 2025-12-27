import { useEffect, useState } from "react";
import Farmerlayout from "../../Layouts/Farmerlayout";
import API from "../../api/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const fetchOrders = async () => {
    try {
      const res = await API.get("/api/orders/farmer", {
        headers: { Authorization: `Bearer ${token}` },
      });
      // ✅ Using your logic: Force state update with fresh data
      setOrders([...res.data]);
    } catch (err) {
      console.error("Error fetching orders", err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, status) => {
    if (!orderId) return;
    try {
      // ✅ Matches your @PutMapping("/api/orders/{orderId}/status")
      await API.put(
        `/api/orders/${orderId}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // ✅ Immediate UI Update matching your logic
      setOrders((prev) =>
        prev.map((o) => (o.orderId === orderId ? { ...o, status } : o))
      );
    } catch (err) {
      console.error("Error updating status", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <Farmerlayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold dark:text-white">📦 Orders Received</h1>
        <button 
          onClick={fetchOrders} 
          className="text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded-lg hover:bg-gray-200 dark:text-white"
        >
          🔄 Refresh
        </button>
      </div>

      {loading ? (
        <p className="text-gray-500">Syncing with server...</p>
      ) : orders.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 p-10 rounded-2xl text-center border border-dashed border-gray-300">
          <p className="text-gray-500">No orders yet. Your products are live in the marketplace!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.orderId} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border dark:border-gray-700">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Product & Order Info */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                      Order #{order.orderId}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-lg font-black dark:text-white">{order.productName}</h3>
                  <div className="mt-2 space-y-1 text-sm">
                    <p className="dark:text-gray-300">Quantity: <span className="font-bold">{order.quantity} kg</span></p>
                    <p className="text-green-600 font-black text-lg">₹{order.totalPrice}</p>
                  </div>
                </div>

                {/* Customer Info & Actions */}
                <div className="flex flex-col justify-between">
                  <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-xl border dark:border-gray-700">
                    <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Customer</p>
                    <p className="text-sm font-bold dark:text-white">{order.customerEmail}</p>
                    <p className="text-xs text-gray-500">Status: <span className="text-blue-600 font-bold uppercase">{order.status}</span></p>
                  </div>

                  <div className="flex gap-2 mt-4">
                    {order.status === "PENDING" && (
                      <>
                        <button
                          onClick={() => updateStatus(order.orderId, "ACCEPTED")}
                          className="flex-1 bg-green-600 text-white font-bold py-2 rounded-xl text-sm hover:bg-green-700 transition-all"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateStatus(order.orderId, "REJECTED")}
                          className="flex-1 bg-red-100 text-red-600 font-bold py-2 rounded-xl text-sm hover:bg-red-200 transition-all"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {order.status === "ACCEPTED" && (
                      <button
                        onClick={() => updateStatus(order.orderId, "PACKED")}
                        className="w-full bg-yellow-500 text-white font-bold py-2 rounded-xl text-sm"
                      >
                        Mark as Packed
                      </button>
                    )}

                    {order.status === "PACKED" && (
                      <button
                        onClick={() => updateStatus(order.orderId, "SHIPPED")}
                        className="w-full bg-blue-600 text-white font-bold py-2 rounded-xl text-sm"
                      >
                        Ship Order
                      </button>
                    )}

                    {order.status === "SHIPPED" && (
                      <button
                        onClick={() => updateStatus(order.orderId, "DELIVERED")}
                        className="w-full bg-purple-600 text-white font-bold py-2 rounded-xl text-sm"
                      >
                        Mark Delivered
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Farmerlayout>
  );
};

export default Orders;
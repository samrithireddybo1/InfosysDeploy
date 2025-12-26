import { useEffect, useState } from "react";
import CustomerLayout from "../../Layouts/CustomerLayout";
import API from "../../api/api";
import OrderTimeline from "../../components/OrderTimeline";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  // 🔹 Fetch customer orders
  const fetchOrders = async () => {
    try {
      const res = await API.get("/api/orders/customer", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setOrders(res.data || []);
    } catch (err) {
      console.error("Error fetching orders", err);
    }
  };

  // ❌ Cancel order (only PENDING)
  const cancelOrder = async (orderId) => {
    try {
      await API.put(
        `/api/orders/${orderId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchOrders(); // ✅ refresh list
    } catch (err) {
      console.error(err);
      alert("Cannot cancel this order");
    }
  };

  // 🔁 Re-Order (for CANCELLED / REJECTED / DELIVERED)
  const reOrder = async (order) => {
    try {
      await API.post(
        "/api/orders/create",
        {
          productId: order.productId,
          quantity: order.quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order placed again!");
      fetchOrders(); // ✅ VERY IMPORTANT
    } catch (err) {
      console.error(err);
      alert("Re-order failed");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <CustomerLayout>
      <h1 className="text-2xl font-bold mb-6">📦 My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders yet</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white p-6 rounded-xl shadow"
            >
              <p><b>Product:</b> {order.productName}</p>
              <p><b>Quantity:</b> {order.quantity}</p>
              <p><b>Total:</b> ₹{order.totalPrice}</p>

              <p className="mt-1">
                <b>Status:</b>{" "}
                <span className="font-semibold text-blue-600">
                  {order.status}
                </span>
              </p>

              {/* 🧭 Order status timeline */}
              <OrderTimeline status={order.status} />

              {/* 🎯 Action Buttons */}
              <div className="flex gap-3 mt-4">
                {/* Cancel → only if PENDING */}
                {order.status === "PENDING" && (
                  <button
                    onClick={() => cancelOrder(order.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Cancel
                  </button>
                )}

                {/* Re-Order → only if completed / rejected / cancelled */}
                {["DELIVERED", "REJECTED", "CANCELLED"].includes(order.status) && (
                  <button
                    onClick={() => reOrder(order)}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                  >
                    Re-Order
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </CustomerLayout>
  );
};

export default MyOrders;

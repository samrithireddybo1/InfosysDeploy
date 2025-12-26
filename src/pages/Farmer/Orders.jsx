import { useEffect, useState } from "react";
import Farmerlayout from "../../Layouts/Farmerlayout";
import API from "../../api/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  const fetchOrders = async () => {
    try {
      const res = await API.get("/api/orders/farmer", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("ORDERS RESPONSE:", res.data);
      setOrders([...res.data]); // ✅ FORCE STATE UPDATE
    } catch (err) {
      console.error("Error fetching orders", err);
    }
  };

  const updateStatus = async (orderId, status) => {
    if (!orderId) return;

    try {
      await API.put(
        `/api/orders/${orderId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // ✅ IMMEDIATE UI UPDATE
      setOrders((prev) =>
        prev.map((o) =>
          o.orderId === orderId ? { ...o, status } : o
        )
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
      <h1 className="text-2xl font-bold mb-6">📦 Orders Received</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders yet</p>
      ) : (
       <div className="space-y-4">
  {orders.map((order) => (
    <div
      key={order.orderId}
      className="bg-white p-6 rounded-xl shadow"
    >
      <div className="grid md:grid-cols-2 gap-4">
        {/* LEFT */}
        <div>
          <p className="font-semibold">
            Order ID: #{order.orderId}
          </p>

          <p>Product: <b>{order.productName}</b></p>
          <p>Quantity: {order.quantity}</p>
          <p>Total: ₹{order.totalPrice}</p>

          <p className="text-sm text-gray-500">
            Ordered on:{" "}
            {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>

        {/* RIGHT */}
        <div>
          <p className="font-semibold">Customer Details</p>
          <p>Name: {order.customerName}</p>
          <p>Email: {order.customerEmail}</p>

          <p className="mt-2">
            Status:{" "}
            <span className="font-bold text-blue-600">
              {order.status}
            </span>
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex gap-2 mt-3">
            {order.status === "PENDING" && (
  <div className="flex gap-3">
    <button
      onClick={() => updateStatus(order.orderId, "ACCEPTED")}
      className="bg-green-600 text-white px-4 py-2 rounded"
    >
      Accept
    </button>

    <button
      onClick={() => updateStatus(order.orderId, "REJECTED")}
      className="bg-red-600 text-white px-4 py-2 rounded"
    >
      Reject
    </button>
  </div>
)}

{order.status === "ACCEPTED" && (
  <button
    onClick={() => updateStatus(order.orderId, "PACKED")}
    className="bg-yellow-600 text-white px-4 py-2 rounded"
  >
    Mark as Packed
  </button>
)}

{order.status === "PACKED" && (
  <button
    onClick={() => updateStatus(order.orderId, "SHIPPED")}
    className="bg-blue-600 text-white px-4 py-2 rounded"
  >
    Ship Order
  </button>
)}

{order.status === "SHIPPED" && (
  <button
    onClick={() => updateStatus(order.orderId, "DELIVERED")}
    className="bg-purple-600 text-white px-4 py-2 rounded"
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

import { useEffect, useState } from "react";
import API from "../../api/api";
import DistributorLayout from "../../Layouts/DistributorLayout";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/api/orders/customer") // same endpoint, filtered by token
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <DistributorLayout>
      <h1 className="text-2xl font-bold mb-6">My Bulk Orders</h1>

      {orders.map(o => (
        <div key={o.id} className="bg-white p-4 rounded-xl mb-4">
          <p className="font-bold">{o.productName}</p>
          <p>Status: {o.status}</p>
          <p>Total: ₹{o.totalPrice}</p>
        </div>
      ))}
    </DistributorLayout>
  );
};

export default Orders;

import React, { useEffect, useState } from "react";
import Farmerlayout from "../../Layouts/Farmerlayout";
import API from "../../api/api";

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    API.get("/api/products/my").then(res => {
      const lowStock = res.data.filter(p => p.quantity < 10);
      setAlerts(lowStock);
    });
  }, []);

  return (
    <Farmerlayout>
      <h1 className="text-2xl font-black mb-6">System Alerts</h1>
      <div className="space-y-4">
        {alerts.map(item => (
          <div key={item.id} className="bg-red-50 border-l-8 border-red-500 p-6 rounded-xl flex justify-between items-center">
            <div>
              <h3 className="font-bold text-red-800">Low Stock Warning: {item.name}</h3>
              <p className="text-sm">Only {item.quantity}kg remaining in warehouse.</p>
            </div>
            <button className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold text-xs">Restock Now</button>
          </div>
        ))}
      </div>
    </Farmerlayout>
  );
};
export default Alerts;
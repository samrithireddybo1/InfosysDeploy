import { useEffect, useState } from "react";
import API from "../../api/api";
import DistributorLayout from "../../Layouts/DistributorLayout";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/api/distributor/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <DistributorLayout>
      <h1 className="text-2xl font-bold mb-6">Wholesale Market</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(p => (
          <div key={p.id} className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-bold">{p.name}</h3>
            <p className="text-sm text-gray-500">
              Quality: {p.qualityScore}
            </p>
            <p className="font-bold text-green-600">
              ₹{p.price}/kg
            </p>
            <p className="text-xs">Available: {p.quantity}kg</p>
          </div>
        ))}
      </div>
    </DistributorLayout>
  );
};

export default Products;

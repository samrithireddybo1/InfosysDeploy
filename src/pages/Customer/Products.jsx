import { useEffect, useState } from "react";
import CustomerLayout from "../../Layouts/CustomerLayout";
import API from "../../api/api";
import ProductCard from "../../components/ProductCard";

const Products = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/api/products/my"); // TEMP endpoint
      setProducts(res.data || []);
    } catch (err) {
      console.error("Error fetching products", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <CustomerLayout>
      <h1 className="text-2xl font-bold mb-6">🛒 Fresh Products</h1>

      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {products.map((p) => (
    <ProductCard key={p.id} product={p} />
  ))}
</div>

      )}
    </CustomerLayout>
  );
};

export default Products;

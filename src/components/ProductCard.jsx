import { useState } from "react";
import API from "../api/api";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  // ✅ Hooks MUST be on top
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const token = localStorage.getItem("token");

  // ✅ Safe guard AFTER hooks
  if (!product) return null;

  const discountPrice =
    product.discount > 0
      ? product.price - (product.price * product.discount) / 100
      : product.price;

  const handleBuyNow = async () => {
    try {
      await API.post(
        "/api/orders/create",
        {
          productId: product.id,
          quantity,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Order placed successfully!");
    } catch (err) {
      alert("Failed to place order");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col">
      {/* Image */}
      <img
        src={product.imageUrls?.[0] || "https://via.placeholder.com/300"}
        alt={product.name}
        className="h-44 w-full object-cover rounded-lg mb-3"
      />

      {/* Product Info */}
      <h2 className="text-lg font-bold text-gray-800 dark:text-white">
        {product.name}
      </h2>

      <p className="text-sm text-gray-500">
        🌾 {product.farmName || "Local Farm"} • 📍 {product.location || "India"}
      </p>

      <p className="text-xs mt-1">
        ⭐ 4.5 | 🌱 AI Quality: <span className="text-green-600">Fresh</span>
      </p>

      {/* Price */}
      <div className="mt-2">
        {product.discount > 0 && (
          <span className="line-through text-gray-400 mr-2">
            ₹{product.price}
          </span>
        )}
        <span className="text-xl font-bold text-green-600">
          ₹{discountPrice}/kg
        </span>
        {product.discount > 0 && (
          <span className="ml-2 text-sm text-red-500">
            {product.discount}% OFF
          </span>
        )}
      </div>

      <p className="text-sm mt-1">Available: {product.quantity} kg</p>

      {/* Quantity */}
      <input
        type="number"
        min="1"
        max={product.quantity}
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="border rounded p-2 mt-3 dark:bg-gray-800 dark:text-white"
      />

      {/* Actions */}
      <div className="flex gap-2 mt-4">
        <button
          onClick={() => addToCart(product, quantity)}
          className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded"
        >
          Add to Cart
        </button>

        <button
          onClick={handleBuyNow}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

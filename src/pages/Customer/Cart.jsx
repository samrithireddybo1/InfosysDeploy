import { useCart } from "../../context/CartContext";
import CustomerLayout from "../../Layouts/CustomerLayout";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <CustomerLayout>
      <h1 className="text-2xl font-bold mb-6">🛒 My Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    ₹{item.price}/kg
                  </p>
                </div>

                <input
                  type="number"
                  min="1"
                  max={item.stock}
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.id, Number(e.target.value))
                  }
                  className="w-20 border rounded p-2 dark:bg-gray-700"
                />

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-between items-center">
            <h2 className="text-xl font-bold">Total: ₹{total}</h2>

            <button
              onClick={() => (window.location.href="/Customer/Checkout")}
              className="bg-green-600 text-white px-6 py-3 rounded-lg"
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </CustomerLayout>
  );
};

export default Cart;

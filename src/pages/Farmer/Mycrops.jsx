import { useEffect, useState } from "react";
import Farmerlayout from "../../Layouts/Farmerlayout";
import API from "../../api/api";

const Mycrops = () => {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyCrops = async () => {
      try {
        const res = await API.get("/api/products/my");
        setCrops(res.data);
      } catch (err) {
        console.error("Failed to fetch crops", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyCrops();
  }, []);

  return (
    <Farmerlayout>
      <h1 className="text-2xl font-bold mb-6">🌾 My Crops</h1>

      {loading && <p>Loading...</p>}

      {!loading && crops.length === 0 && (
        <p className="text-gray-500">No crops added yet.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {crops.map((crop) => (
          <div
            key={crop.id}
            className="bg-white p-4 rounded-xl shadow"
          >
            <img
              src={crop.imageUrls?.[0]}
              alt={crop.name}
              className="h-40 w-full object-cover rounded-lg mb-3"
            />

            <h2 className="font-semibold text-lg">{crop.name}</h2>
            <p className="text-sm text-gray-600">
              Type: {crop.type}
            </p>
            <p className="text-sm">
              Price: ₹{crop.price}/kg
            </p>
            <p className="text-sm text-green-600">
              Quantity: {crop.quantity} kg
            </p>
          </div>
        ))}
      </div>
    </Farmerlayout>
  );
};

export default Mycrops;

import React, { useEffect, useState } from "react";
import Farmerlayout from "../../Layouts/Farmerlayout";
import API from "../../api/api";

const Mycrops = () => {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCrop, setEditingCrop] = useState(null); // ✅ Track which crop is being edited
  const token = localStorage.getItem("token");

  const fetchMyCrops = async () => {
    try {
      const res = await API.get("/api/products/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCrops(res.data || []);
    } catch (err) {
      console.error("Error fetching farmer crops", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this crop from marketplace?")) return;
    try {
      await API.delete(`/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCrops(crops.filter(crop => crop.id !== id));
    } catch (err) {
      alert("Failed to delete. Ensure the @DeleteMapping is added to ProductController.");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/api/products/${editingCrop.id}`, editingCrop, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Crop updated!");
      setEditingCrop(null);
      fetchMyCrops();
    } catch (err) {
      alert("Update failed. Check if @PutMapping exists in Backend.");
    }
  };

  useEffect(() => { fetchMyCrops(); }, []);

  return (
    <Farmerlayout>
      <h1 className="text-2xl font-black mb-8 dark:text-white">My Warehouse</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {crops.map((crop) => (
          <div key={crop.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border dark:border-gray-700 overflow-hidden">
            <img src={crop.imageUrls?.[0]} className="h-40 w-full object-cover" alt="" />
            <div className="p-4">
              <h3 className="font-bold dark:text-white">{crop.name}</h3>
              <p className="text-green-600 font-bold">₹{crop.price}/kg</p>
              <p className="text-xs text-gray-500">Stock: {crop.quantity}kg</p>
              
              <div className="flex gap-2 mt-4">
                <button 
                  onClick={() => setEditingCrop(crop)}
                  className="flex-1 bg-gray-100 dark:bg-gray-700 dark:text-white py-2 rounded-lg text-xs font-bold"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(crop.id)}
                  className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg text-xs font-bold"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Edit Modal */}
      {editingCrop && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={handleUpdate} className="bg-white dark:bg-gray-800 p-6 rounded-3xl max-w-md w-full shadow-2xl">
            <h2 className="text-xl font-bold mb-4 dark:text-white">Edit {editingCrop.name}</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400">PRICE (₹)</label>
                <input 
                  type="number" 
                  value={editingCrop.price} 
                  onChange={(e) => setEditingCrop({...editingCrop, price: e.target.value})}
                  className="w-full p-3 rounded-xl border dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400">QUANTITY (KG)</label>
                <input 
                  type="number" 
                  value={editingCrop.quantity} 
                  onChange={(e) => setEditingCrop({...editingCrop, quantity: e.target.value})}
                  className="w-full p-3 rounded-xl border dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setEditingCrop(null)} className="flex-1 py-3 font-bold text-gray-500">Cancel</button>
              <button type="submit" className="flex-1 py-3 bg-green-600 text-white font-bold rounded-xl">Save Changes</button>
            </div>
          </form>
        </div>
      )}
    </Farmerlayout>
  );
};

export default Mycrops;
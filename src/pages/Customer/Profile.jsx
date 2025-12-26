import { useEffect, useState } from "react";
import CustomerLayout from "../../Layouts/CustomerLayout";
import API from "../../api/api";

const Profile = () => {
  const [user, setUser] = useState({});
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const token = localStorage.getItem("token");

  const fetchProfile = async () => {
    try {
      const res = await API.get("/api/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(res.data);
      setPhone(res.data.phone || "");
      setAddress(res.data.address || "");
    } catch (err) {
      console.error("Error fetching profile", err);
    }
  };

  const updateProfile = async () => {
    try {
      await API.put(
        "/api/users/me",
        { phone, address },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile", err);
      alert("Update failed");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <CustomerLayout>
      <h1 className="text-2xl font-bold mb-6">👤 My Profile</h1>

      <div className="bg-white p-6 rounded-xl shadow max-w-xl">
        <p className="mb-2">
          <b>Name:</b> {user.name}
        </p>
        <p className="mb-2">
          <b>Email:</b> {user.email}
        </p>

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border p-3 rounded w-full mt-4"
        />

        <textarea
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="border p-3 rounded w-full mt-4"
          rows="3"
        />

        <button
          onClick={updateProfile}
          className="bg-green-600 text-white px-6 py-3 rounded mt-4 w-full"
        >
          Save Changes
        </button>
      </div>
    </CustomerLayout>
  );
};

export default Profile;

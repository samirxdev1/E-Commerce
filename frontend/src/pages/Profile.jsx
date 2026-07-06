// src/pages/Profile.jsx
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Profile() {
  const { user, setUser, idToken, loading } = useAuth();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({});
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!idToken) return;
      try {
        const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-ba09.up.railway.app/';
        const res = await axios.get(`${BASE_SERVER_URL}v1/user/orders`, {
          headers: { Authorization: `Bearer ${idToken}` }
        });
        setOrders(res.data.orders || []);
      } catch (err) {
        console.error("Error fetching orders in profile", err);
      } finally {
        setOrdersLoading(false);
      }
    };
    fetchOrders();
  }, [idToken]);

  const handleEditClick = () => {
    setForm({
      name: user?.name || user?.displayName || "",
      email: user?.email || "",
      phone: user?.phone || "",
      address: user?.address || "",
      gender: user?.gender || "",
      age: user?.age || "",
    });
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-ba09.up.railway.app/';
      const res = await axios.put(
        `${BASE_SERVER_URL}api/user/profile`,
        form,
        {
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        }
      );
      
      setUser((prev) => ({ ...prev, ...form }));
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update profile:", error);
      alert("Failed to update profile. Please try again.");
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
    setForm({ ...form, phone: value });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-500 text-sm">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-red-500 text-sm">You are not logged in. Please login first.</p>
      </div>
    );
  }

  const initials = (user?.name || user?.displayName || user?.email || "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-5">

        {/* Header */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-semibold shrink-0">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-lg text-gray-900 truncate">
              {user?.name || user?.displayName || "No name set"}
            </p>
            <p className="text-sm text-gray-500 truncate">{user?.email}</p>
          </div>
          <button
            onClick={isEditing ? () => setIsEditing(false) : handleEditClick}
            className="text-sm px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition"
          >
            {isEditing ? "Cancel" : "✏️ Edit"}
          </button>
        </div>

        {/* Orders stat — clickable */}
        <button
          onClick={() => navigate("/orders")}
          className="w-full bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between hover:bg-gray-50 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-lg font-semibold">
              {orders.length}
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-900">Total Orders Placed</p>
              <p className="text-xs text-gray-500">Click to view all orders</p>
            </div>
          </div>
          <span className="text-gray-400 text-lg">→</span>
        </button>

        {/* Account details */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="font-semibold text-gray-900 mb-4">Account details</p>

          {!isEditing ? (
            <dl className="divide-y divide-gray-100 text-sm">
              <div className="flex justify-between py-2.5">
                <dt className="text-gray-500">Phone</dt>
                <dd className="text-gray-900">{user.phone || "Not set"}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-gray-500">Default address</dt>
                <dd className="text-gray-900">{user.address || "Not set"}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-gray-500">Gender</dt>
                <dd className="text-gray-900">{user.gender || "Not set"}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-gray-500">Age</dt>
                <dd className="text-gray-900">{user.age || "Not set"}</dd>
              </div>
            </dl>
          ) : (
            <div className="space-y-4">

              {/* Full name */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Full name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Phone <span className="text-gray-400">(10 digits)</span>
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={handlePhoneChange}
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <p className="text-xs text-gray-400 mt-1">{form.phone?.length || 0}/10 digits</p>
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Default address</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">Gender</label>
                <div className="flex items-center gap-6">
                  {["Male", "Female", "Other"].map((g) => (
                    <label key={g} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value={g}
                        checked={form.gender === g}
                        onChange={(e) => setForm({ ...form, gender: e.target.value })}
                        className="accent-blue-600 w-4 h-4"
                      />
                      <span className="text-sm text-gray-700">{g}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Age */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Age</label>
                <input
                  type="number"
                  value={form.age}
                  min={1}
                  max={120}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === "" || (Number(val) >= 1 && Number(val) <= 120)) {
                      setForm({ ...form, age: val });
                    }
                  }}
                  placeholder="Your age"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <button
                onClick={handleSave}
                className="w-full bg-gray-900 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-gray-800 transition"
              >
                Save changes
              </button>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FiShoppingBag, FiCalendar, FiBox, FiChevronRight, FiInbox } from "react-icons/fi";

const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-ba09.up.railway.app/';

export default function Orders() {
  const { idToken } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${BASE_SERVER_URL}v1/user/orders`, {
          headers: { Authorization: `Bearer ${idToken}` }
        });
        setOrders(res.data.orders || []);
      } catch (error) {
        console.error("Fetch Orders Error:", error);
        toast.error("Failed to fetch order history.");
      } finally {
        setLoading(false);
      }
    };

    if (idToken) {
      fetchOrders();
    }
  }, [idToken]);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "Processing":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <p className="text-zinc-500 text-sm">Loading order history...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 py-10 px-4 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-zinc-950 mb-8 flex items-center gap-2">
          <FiShoppingBag className="text-zinc-800" /> Order History
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center shadow-sm space-y-4">
            <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mx-auto text-zinc-400 shadow-inner">
              <FiInbox size={28} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-900">No orders found</h3>
              <p className="text-zinc-500 text-sm mt-1">Looks like you haven't placed any orders yet.</p>
            </div>
            <Link
              to="/products"
              className="inline-block bg-zinc-950 hover:bg-zinc-800 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition shadow-md shadow-black/10"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const formattedDate = new Date(order.createdAt).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              });

              return (
                <div
                  key={order.id}
                  className="bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  {/* Card Header */}
                  <div className="flex flex-wrap justify-between items-center gap-4 pb-4 border-b border-zinc-100">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Order ID</p>
                      <p className="text-sm font-mono font-bold text-zinc-900">{order.id}</p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xs text-zinc-400 flex items-center justify-end gap-1">
                          <FiCalendar /> {formattedDate}
                        </p>
                        <p className="text-sm font-extrabold text-zinc-950 mt-1">₹{order.totalAmount.toLocaleString()}/-</p>
                      </div>

                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium border ${getStatusStyle(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="divide-y divide-zinc-100 mt-4">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex gap-4 py-3 first:pt-0 last:pb-0">
                        <div className="w-14 h-14 rounded-xl bg-zinc-100 border border-zinc-200/60 overflow-hidden shrink-0">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[10px] text-zinc-400 font-semibold">
                              No Image
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-zinc-900 truncate">{item.name}</h4>
                          <p className="text-xs text-zinc-500 mt-0.5">
                            Size: {item.size || "Standard"} | Qty: {item.quantity}
                          </p>
                          <p className="text-xs font-bold text-zinc-950 mt-1">₹{item.price.toLocaleString()}/-</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Address Summary */}
                  {order.shippingAddress && (
                    <div className="mt-4 pt-3 border-t border-dashed border-zinc-100 flex items-start gap-2 text-zinc-500 text-xs">
                      <FiBox className="mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-zinc-700">Delivered to:</strong> {order.shippingAddress}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  FiShoppingBag, FiCalendar, FiBox, FiChevronDown, FiChevronUp, 
  FiMapPin, FiCreditCard, FiInbox, FiTruck, FiClock, FiCheck 
} from "react-icons/fi";

const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-4d1c.up.railway.app/';

// Custom Skeleton Component for Loading State
const OrderSkeleton = () => (
  <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 space-y-4 animate-pulse">
    <div className="flex justify-between items-center pb-4 border-b border-zinc-100">
      <div className="space-y-2">
        <div className="h-3 w-20 bg-zinc-200 rounded"></div>
        <div className="h-4 w-40 bg-zinc-200 rounded"></div>
      </div>
      <div className="h-8 w-24 bg-zinc-200 rounded-full"></div>
    </div>
    <div className="space-y-3">
      <div className="flex gap-4">
        <div className="w-14 h-14 bg-zinc-200 rounded-xl"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 w-1/3 bg-zinc-200 rounded"></div>
          <div className="h-3 w-1/4 bg-zinc-200 rounded"></div>
        </div>
      </div>
    </div>
  </div>
);

export default function Orders() {
  const { idToken, user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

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
        toast.error("Failed to fetch your order history.");
      } finally {
        setLoading(false);
      }
    };

    if (idToken) {
      fetchOrders();
    }
  }, [idToken]);

  const toggleExpand = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
      case "Processing":
        return "bg-indigo-50 text-indigo-700 border-indigo-200/80";
      case "Shipped":
        return "bg-blue-50 text-blue-700 border-blue-200/80";
      case "Cancelled":
        return "bg-rose-50 text-rose-700 border-rose-200/80";
      default:
        return "bg-amber-50 text-amber-700 border-amber-200/80";
    }
  };

  // Stepper steps status mapper
  const getStepStatus = (currentStatus, stepName) => {
    const orderFlow = ["Pending", "Processing", "Shipped", "Completed"];
    const status = currentStatus || "Pending";
    const currentIndex = orderFlow.indexOf(status);
    const stepIndex = orderFlow.indexOf(stepName);

    if (status === "Cancelled") {
      return stepName === "Pending" ? "completed" : stepName === "Cancelled" ? "active" : "disabled";
    }

    if (currentIndex >= stepIndex) {
      return currentIndex === stepIndex ? "active" : "completed";
    }
    return "disabled";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 py-12 px-4 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="h-8 w-48 bg-zinc-200 rounded animate-pulse mb-8"></div>
          <OrderSkeleton />
          <OrderSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-black text-zinc-900 tracking-tight flex items-center gap-3">
              <span className="p-2.5 bg-zinc-900 text-white rounded-2xl shadow-lg shadow-black/10">
                <FiShoppingBag size={24} />
              </span>
              My Orders
            </h1>
            <p className="text-zinc-500 text-xs mt-1.5 ml-1">
              Track delivery status, view invoices, and request returns
            </p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white border border-zinc-200 rounded-3xl p-16 text-center shadow-[0_4px_20px_rgba(0,0,0,0.02)] space-y-6 max-w-lg mx-auto">
            <div className="w-20 h-20 bg-zinc-50 rounded-3xl flex items-center justify-center mx-auto text-zinc-400 border border-zinc-100 shadow-inner">
              <FiInbox size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-zinc-900">No Orders Found</h3>
              <p className="text-zinc-500 text-xs mt-1.5 max-w-xs mx-auto">
                Looks like you haven't placed any orders yet. Explore our latest items to start shopping.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-block bg-zinc-950 hover:bg-zinc-800 text-white font-bold py-3 px-8 rounded-2xl text-xs tracking-wider uppercase transition-all shadow-lg shadow-black/15 hover:shadow-black/25 active:scale-95"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const isExpanded = expandedOrder === order.id;
              const formattedDate = order.createdAt
                ? new Date(order.createdAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })
                : "N/A";

              return (
                <div
                  key={order.id}
                  className={`bg-white border transition-all duration-300 rounded-3xl overflow-hidden shadow-sm hover:shadow-md ${
                    isExpanded ? "border-zinc-900 shadow-zinc-150" : "border-zinc-200/80"
                  }`}
                >
                  {/* Card Overview Area */}
                  <div
                    onClick={() => toggleExpand(order.id)}
                    className="p-6 flex flex-wrap justify-between items-center gap-6 cursor-pointer select-none bg-gradient-to-b hover:from-zinc-50/20 hover:to-zinc-50/60 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">ORDER REFERRAL</span>
                        <span className="text-xs font-mono font-extrabold text-zinc-800 bg-zinc-100 px-2 py-0.5 rounded-md">{(order.id || "").slice(-6).toUpperCase()}</span>
                      </div>
                      <p className="text-sm font-semibold text-zinc-900 flex items-center gap-2">
                        <FiCalendar className="text-zinc-400" /> {formattedDate}
                      </p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">GRAND TOTAL</span>
                        <p className="text-base font-extrabold text-zinc-950 mt-0.5">₹{order.totalAmount ? Number(order.totalAmount).toLocaleString() : "0"}/-</p>
                      </div>

                      <span
                        className={`text-xs px-3 py-1.5 rounded-full font-bold border transition ${getStatusBadge(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>

                      <button className="text-zinc-400 hover:text-zinc-800 transition">
                        {isExpanded ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
                      </button>
                    </div>
                  </div>

                  {/* Expandable Details Area */}
                  {isExpanded && (
                    <div className="border-t border-zinc-100 bg-zinc-50/40 p-6 space-y-6">
                      
                      {/* Delivery Stepper Progress */}
                      <div className="bg-white border border-zinc-200/50 rounded-2xl p-6 shadow-xs">
                        <h4 className="text-xs font-black text-zinc-400 uppercase tracking-widest mb-6 flex items-center gap-1.5">
                          <FiTruck /> Shipping status
                        </h4>
                        
                        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-0">
                          {/* Progress Line Background */}
                          <div className="absolute left-[11px] top-6 bottom-6 md:left-6 md:right-6 md:top-[11px] md:bottom-auto h-full md:h-0.5 bg-zinc-200 -z-0"></div>

                          {/* Step 1: Ordered */}
                          <div className="flex md:flex-col items-center gap-3 md:gap-2.5 z-10">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center border-2 text-xs font-bold ${
                              getStepStatus(order.status, "Pending") === "completed" 
                                ? "bg-emerald-500 border-emerald-500 text-white" 
                                : "bg-white border-zinc-300 text-zinc-400"
                            }`}>
                              {getStepStatus(order.status, "Pending") === "completed" ? <FiCheck size={12} /> : "1"}
                            </span>
                            <div className="text-left md:text-center">
                              <span className="text-xs font-bold text-zinc-800 block">Ordered</span>
                              <span className="text-[10px] text-zinc-400">Order Placed</span>
                            </div>
                          </div>

                          {/* Step 2: Processing */}
                          <div className="flex md:flex-col items-center gap-3 md:gap-2.5 z-10">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center border-2 text-xs font-bold ${
                              getStepStatus(order.status, "Processing") === "completed"
                                ? "bg-emerald-500 border-emerald-500 text-white"
                                : getStepStatus(order.status, "Processing") === "active"
                                ? "bg-indigo-600 border-indigo-600 text-white"
                                : "bg-white border-zinc-300 text-zinc-400"
                            }`}>
                              {getStepStatus(order.status, "Processing") === "completed" ? <FiCheck size={12} /> : "2"}
                            </span>
                            <div className="text-left md:text-center">
                              <span className="text-xs font-bold text-zinc-800 block">Processing</span>
                              <span className="text-[10px] text-zinc-400">Packaging items</span>
                            </div>
                          </div>

                          {/* Step 3: Shipped */}
                          <div className="flex md:flex-col items-center gap-3 md:gap-2.5 z-10">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center border-2 text-xs font-bold ${
                              getStepStatus(order.status, "Shipped") === "completed"
                                ? "bg-emerald-500 border-emerald-500 text-white"
                                : getStepStatus(order.status, "Shipped") === "active"
                                ? "bg-indigo-600 border-indigo-600 text-white"
                                : "bg-white border-zinc-300 text-zinc-400"
                            }`}>
                              {getStepStatus(order.status, "Shipped") === "completed" ? <FiCheck size={12} /> : "3"}
                            </span>
                            <div className="text-left md:text-center">
                              <span className="text-xs font-bold text-zinc-800 block">Shipped</span>
                              <span className="text-[10px] text-zinc-400">In Transit</span>
                            </div>
                          </div>

                          {/* Step 4: Delivered */}
                          <div className="flex md:flex-col items-center gap-3 md:gap-2.5 z-10">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center border-2 text-xs font-bold ${
                              getStepStatus(order.status, "Completed") === "active" || order.status === "Completed"
                                ? "bg-emerald-500 border-emerald-500 text-white"
                                : "bg-white border-zinc-300 text-zinc-400"
                            }`}>
                              {order.status === "Completed" ? <FiCheck size={12} /> : "4"}
                            </span>
                            <div className="text-left md:text-center">
                              <span className="text-xs font-bold text-zinc-800 block">Delivered</span>
                              <span className="text-[10px] text-zinc-400">Package Arrived</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Items Listing & Details Split */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        
                        {/* Left: Items list */}
                        <div className="md:col-span-7 bg-white border border-zinc-200/50 rounded-2xl p-5 shadow-xs space-y-4">
                          <h5 className="text-xs font-black text-zinc-400 uppercase tracking-widest pb-2 border-b border-zinc-100 flex items-center gap-1.5">
                            <FiBox /> Order items ({order.items?.length || 0})
                          </h5>
                          
                          <div className="divide-y divide-zinc-100">
                            {order.items?.map((item, idx) => (
                              <div key={idx} className="flex gap-4 py-3.5 first:pt-0 last:pb-0">
                                <div className="w-16 h-16 rounded-xl bg-zinc-100 border border-zinc-200/60 overflow-hidden shrink-0">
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
                                  <p className="text-xs text-zinc-500 mt-1">
                                    Size: <span className="font-medium text-zinc-700">{item.size || "S"}</span> | Qty: <span className="font-medium text-zinc-700">{item.quantity}</span>
                                  </p>
                                  <p className="text-xs font-black text-zinc-950 mt-1.5">₹{item.price ? Number(item.price).toLocaleString() : "0"}/-</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Right: Delivery Address & Payment Summary */}
                        <div className="md:col-span-5 space-y-4">
                          {/* Shipping address */}
                          <div className="bg-white border border-zinc-200/50 rounded-2xl p-5 shadow-xs space-y-2.5">
                            <h5 className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-1.5 pb-1 border-b border-zinc-55">
                              <FiMapPin /> Delivery Location
                            </h5>
                            <div>
                              <p className="text-sm font-semibold text-zinc-800">{user?.name || "Customer"}</p>
                              <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">{order.shippingAddress}</p>
                              {user?.phone && <p className="text-xs text-zinc-400 mt-1.5">Phone: {user.phone}</p>}
                            </div>
                          </div>

                          {/* Payment information */}
                          <div className="bg-white border border-zinc-200/50 rounded-2xl p-5 shadow-xs space-y-2.5">
                            <h5 className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-1.5 pb-1 border-b border-zinc-55">
                              <FiCreditCard /> Payment Summary
                            </h5>
                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between text-zinc-500">
                                <span>Method</span>
                                <span className="font-bold text-zinc-800">{order.paymentInfo?.method || "Cash on Delivery"}</span>
                              </div>
                              <div className="flex justify-between text-zinc-500">
                                <span>Payment Status</span>
                                <span className="font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                                  {order.paymentInfo?.status || "Pending"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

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

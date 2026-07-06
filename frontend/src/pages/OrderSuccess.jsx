import React from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import { FiCheckCircle, FiHome, FiShoppingBag, FiTruck } from "react-icons/fi";

export default function OrderSuccess() {
  const { orderId } = useParams();
  const location = useLocation();
  const order = location.state?.order;

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full bg-white border border-zinc-200 rounded-3xl p-8 shadow-xl text-center space-y-6 animate-in fade-in duration-500">
        
        {/* Animated green checkmark wrapper */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-green-100 animate-ping opacity-75"></div>
            <div className="relative w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20">
              <FiCheckCircle size={40} />
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-black text-zinc-900">Order Placed Successfully!</h1>
          <p className="text-zinc-500 text-sm mt-2">Thank you for your purchase. Your order has been registered.</p>
        </div>

        {/* Order Details Panel */}
        <div className="bg-zinc-50 rounded-2xl p-5 border border-zinc-100 text-left space-y-3">
          <div className="flex justify-between text-xs text-zinc-500">
            <span>Order Reference</span>
            <span className="font-mono font-bold text-zinc-900">{orderId}</span>
          </div>

          {order?.totalAmount && (
            <div className="flex justify-between text-xs text-zinc-500">
              <span>Total Amount</span>
              <span className="font-bold text-zinc-900">₹{order.totalAmount.toLocaleString()}/-</span>
            </div>
          )}

          {order?.shippingAddress && (
            <div className="text-xs text-zinc-500 pt-2 border-t border-zinc-150">
              <span className="block text-[10px] uppercase font-semibold text-zinc-400 mb-1 flex items-center gap-1">
                <FiTruck /> Shipping to
              </span>
              <span className="block text-zinc-800 line-clamp-2">{order.shippingAddress}</span>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            to="/orders"
            className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-3 px-4 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-sm"
          >
            <FiShoppingBag size={16} /> View My Orders
          </Link>
          <Link
            to="/"
            className="flex-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-bold py-3 px-4 rounded-xl text-sm transition flex items-center justify-center gap-2"
          >
            <FiHome size={16} /> Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

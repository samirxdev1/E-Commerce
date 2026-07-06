import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";
import { FiMapPin, FiPlus, FiShoppingBag, FiTruck, FiDollarSign, FiPercent } from "react-icons/fi";

const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-ba09.up.railway.app/';

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, setUser, idToken } = useAuth();

  // Get items passed from "Buy Now"
  const checkoutItems = location.state?.items || [];

  // Redirect to products if no items to checkout
  useEffect(() => {
    if (checkoutItems.length === 0) {
      toast.warn("Your checkout is empty!");
      navigate("/products");
    }
  }, [checkoutItems, navigate]);

  // States
  const [addressOption, setAddressOption] = useState(user?.address ? "saved" : "new");
  const [newAddress, setNewAddress] = useState({
    street: "",
    city: "",
    state: "",
    pincode: "",
    phone: user?.phone || "",
  });
  const [saveAsDefault, setSaveAsDefault] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculations
  const subtotal = checkoutItems.reduce((acc, item) => {
    const price = item.salePrice && item.salePrice < item.price ? item.salePrice : item.price;
    return acc + price * item.quantity;
  }, 0);

  const cgst = subtotal * 0.09;
  const sgst = subtotal * 0.09;
  const tax = cgst + sgst;
  const shippingFee = subtotal >= 999 ? 0 : 99;
  const totalAmount = subtotal + tax + shippingFee;

  const handleInputChange = (e) => {
    setNewAddress({ ...newAddress, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Validate Address
    let shippingAddress = "";
    let finalPhone = user?.phone || "";

    if (addressOption === "saved") {
      if (!user?.address) {
        toast.error("Please add a shipping address.");
        return;
      }
      shippingAddress = user.address;
    } else {
      const { street, city, state, pincode, phone } = newAddress;
      if (!street || !city || !state || !pincode || !phone) {
        toast.error("Please fill in all address fields.");
        return;
      }
      shippingAddress = `${street}, ${city}, ${state} - ${pincode}`;
      finalPhone = phone;
    }

    try {
      setIsSubmitting(true);

      // 1. Optionally save new address as default user address
      if (addressOption === "new" && saveAsDefault) {
        await axios.put(
          `${BASE_SERVER_URL}api/user/profile`,
          { address: shippingAddress, phone: finalPhone },
          { headers: { Authorization: `Bearer ${idToken}` } }
        );
        // Sync context state
        setUser((prev) => ({ ...prev, address: shippingAddress, phone: finalPhone }));
      }

      // 2. Create the Order
      const itemsForOrder = checkoutItems.map(item => ({
        productId: item.id || item._id || item.slug,
        name: item.name,
        quantity: item.quantity,
        price: item.salePrice && item.salePrice < item.price ? item.salePrice : item.price,
        size: item.size,
        image: Array.isArray(item.images) ? item.images[0] : (item.images || item.image || "")
      }));

      const orderPayload = {
        items: itemsForOrder,
        totalAmount: Number(totalAmount.toFixed(2)),
        shippingAddress: shippingAddress,
        paymentInfo: {
          method: "Cash on Delivery",
          status: "Pending"
        }
      };

      const res = await axios.post(
        `${BASE_SERVER_URL}v1/user/orders`,
        orderPayload,
        { headers: { Authorization: `Bearer ${idToken}` } }
      );

      toast.success("Order placed successfully!");
      navigate(`/order-success/${res.data.orderId}`, { state: { order: res.data.order } });
    } catch (error) {
      console.error("Order Creation Error:", error);
      toast.error(error.response?.data?.error || "Failed to place order. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (checkoutItems.length === 0) return null;

  return (
    <div className="min-h-screen bg-zinc-50 pt-8 pb-16 px-4 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold text-zinc-950 mb-8 flex items-center gap-2">
          <FiShoppingBag className="text-zinc-800" /> Secure Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Address, Shipping & Payment Selection */}
          <div className="lg:col-span-7 space-y-6">
            {/* Shipping Address Container */}
            <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <FiMapPin className="text-zinc-500" /> Shipping Address
              </h2>

              <div className="space-y-4">
                {/* Options toggle */}
                {user?.address && (
                  <div className="flex gap-4 mb-4">
                    <label className={`flex-1 p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${addressOption === "saved" ? "border-zinc-900 bg-zinc-50/50" : "border-zinc-200 hover:border-zinc-300"}`}>
                      <input
                        type="radio"
                        name="addressOption"
                        value="saved"
                        checked={addressOption === "saved"}
                        onChange={() => setAddressOption("saved")}
                        className="mt-1 accent-zinc-900"
                      />
                      <div>
                        <span className="font-semibold text-sm text-zinc-900 block">Deliver to Saved Address</span>
                        <span className="text-xs text-zinc-500 mt-1 block">{user.address}</span>
                      </div>
                    </label>

                    <label className={`flex-1 p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${addressOption === "new" ? "border-zinc-900 bg-zinc-50/50" : "border-zinc-200 hover:border-zinc-300"}`}>
                      <input
                        type="radio"
                        name="addressOption"
                        value="new"
                        checked={addressOption === "new"}
                        onChange={() => setAddressOption("new")}
                        className="mt-1 accent-zinc-900"
                      />
                      <div>
                        <span className="font-semibold text-sm text-zinc-900 block">Use a New Address</span>
                        <span className="text-xs text-zinc-500 mt-1 block">Specify a new delivery location</span>
                      </div>
                    </label>
                  </div>
                )}

                {/* Saved Address Display */}
                {addressOption === "saved" && user?.address && (
                  <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200/80">
                    <p className="text-sm font-medium text-zinc-800">{user.name}</p>
                    <p className="text-xs text-zinc-500 mt-1">{user.address}</p>
                    <p className="text-xs text-zinc-500 mt-1">Phone: {user.phone || "Not provided"}</p>
                  </div>
                )}

                {/* New Address Form */}
                {(addressOption === "new" || !user?.address) && (
                  <div className="space-y-4 pt-2">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Street Address</label>
                      <input
                        type="text"
                        name="street"
                        value={newAddress.street}
                        onChange={handleInputChange}
                        placeholder="House No, Apartment, Street Name"
                        className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">City</label>
                        <input
                          type="text"
                          name="city"
                          value={newAddress.city}
                          onChange={handleInputChange}
                          placeholder="e.g. Mumbai"
                          className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">State</label>
                        <input
                          type="text"
                          name="state"
                          value={newAddress.state}
                          onChange={handleInputChange}
                          placeholder="e.g. Maharashtra"
                          className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Pincode</label>
                        <input
                          type="text"
                          name="pincode"
                          value={newAddress.pincode}
                          onChange={handleInputChange}
                          placeholder="6-digit ZIP code"
                          className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Mobile Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={newAddress.phone}
                        onChange={handleInputChange}
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
                        required
                      />
                    </div>

                    <label className="flex items-center gap-2 mt-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={saveAsDefault}
                        onChange={(e) => setSaveAsDefault(e.target.checked)}
                        className="w-4 h-4 accent-zinc-900 rounded border-zinc-300 focus:ring-zinc-900"
                      />
                      <span className="text-xs text-zinc-600">Save this address to my profile as default</span>
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Method Container */}
            <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <FiDollarSign className="text-zinc-500" /> Payment Options
              </h2>
              <div className="p-4 border-2 border-zinc-900 bg-zinc-50/50 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-zinc-200 text-zinc-800 flex items-center justify-center font-bold text-xs">COD</div>
                  <div>
                    <span className="font-semibold text-sm text-zinc-900 block">Cash on Delivery</span>
                    <span className="text-xs text-zinc-500 block">Pay when order arrives at your door</span>
                  </div>
                </div>
                <span className="w-4 h-4 rounded-full border-4 border-zinc-950 bg-white"></span>
              </div>
            </div>
          </div>

          {/* RIGHT: Order Summary & Placement */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="text-lg font-bold text-zinc-900 mb-4 pb-2 border-b border-zinc-100">Order Summary</h2>

              {/* Product Listing */}
              <div className="divide-y divide-zinc-100 max-h-[240px] overflow-y-auto pr-1">
                {checkoutItems.map((item, idx) => {
                  const itemPrice = item.salePrice && item.salePrice < item.price ? item.salePrice : item.price;
                  const itemImage = Array.isArray(item.images) ? item.images[0] : (item.images || item.image || "");
                  return (
                    <div key={idx} className="flex gap-4 py-3 first:pt-0 last:pb-0">
                      <div className="w-16 h-16 rounded-xl bg-zinc-100 border border-zinc-200/60 overflow-hidden shrink-0">
                        {itemImage ? (
                          <img src={itemImage} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs text-zinc-400 font-medium">No Image</div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-zinc-900 truncate">{item.name}</h4>
                        <p className="text-xs text-zinc-500 mt-0.5">Size: {item.size} | Qty: {item.quantity}</p>
                        <p className="text-sm font-bold text-zinc-950 mt-1">₹{itemPrice.toLocaleString()}/-</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pricing breakdown */}
              <div className="mt-6 pt-4 border-t border-zinc-100 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Subtotal</span>
                  <span className="font-semibold text-zinc-900">₹{subtotal.toLocaleString()}/-</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500 flex items-center gap-1">
                    <FiPercent className="text-zinc-400" /> Taxes (18% GST)
                  </span>
                  <span className="font-semibold text-zinc-900">₹{tax.toFixed(2)}/-</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500 flex items-center gap-1">
                    <FiTruck className="text-zinc-400" /> Shipping
                  </span>
                  <span className="font-semibold text-zinc-900">
                    {shippingFee === 0 ? <span className="text-green-600 font-medium">Free</span> : `₹${shippingFee}/-`}
                  </span>
                </div>

                <div className="flex justify-between text-base font-extrabold text-zinc-950 pt-2 border-t border-dashed border-zinc-200">
                  <span>Grand Total</span>
                  <span>₹{totalAmount.toLocaleString()}/-</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
                className="w-full mt-6 bg-zinc-950 hover:bg-zinc-800 text-white font-bold py-3.5 px-6 rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-black/10 hover:shadow-black/20"
              >
                {isSubmitting ? (
                  <span>Processing...</span>
                ) : (
                  <>Place COD Order (₹{totalAmount.toLocaleString()}/-)</>
                )}
              </button>

              <p className="text-[10px] text-center text-zinc-400 mt-3">
                By placing the order, you agree to our Terms of Use and Sale policies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

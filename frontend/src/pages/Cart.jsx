import { Link } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiShoppingCart, FiArrowLeft } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const formatPrice = (value) => {
  if (value === null || value === undefined || value === '') return 'N/A';
  const number = Number(value);
  if (Number.isNaN(number)) return 'N/A';
  return `${String.fromCharCode(8377)}${number.toFixed(2)}`;
};

const getProductImage = (product) => {
  if (Array.isArray(product.images)) return product.images[0];
  return product.images;
};

// ─── Empty Cart State ─────────────────────────────────────────────────────────
const EmptyCart = () => (
  <div className="flex flex-col items-center justify-center py-32 text-center px-4">
    <div className="w-20 h-20 rounded-full bg-zinc-100 flex items-center justify-center mb-6">
      <FiShoppingCart className="text-3xl text-zinc-400" />
    </div>
    <h2 className="text-xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
    <p className="text-sm text-gray-400 mb-8 max-w-xs">
      Looks like you haven't added anything yet. Browse our products and find something you like.
    </p>
    <Link
      to="/products"
      className="inline-flex items-center gap-2 bg-gray-900 text-white text-sm font-semibold
                 px-6 py-3 rounded-xl hover:bg-[#088178] transition-colors duration-200"
    >
      <FiArrowLeft />
      Browse Products
    </Link>
  </div>
);

// ─── Cart Item Row ────────────────────────────────────────────────────────────
const CartItem = ({ item }) => {
  const { increaseQty, decreaseQty, removeFromCart } = useCart();
  const key = item.slug || item.id || item._id;
  const imageUrl = getProductImage(item);
  const itemPrice = Number(item.salePrice ?? item.price ?? 0);

  return (
    <div className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-4
                    shadow-[0_2px_8px_rgba(0,0,0,0.04)]">

      {/* Image */}
      <Link to={`/product/${item.slug}`} className="flex-shrink-0">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-gray-100">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={item.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">
              No image
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <Link to={`/product/${item.slug}`}>
          <h3 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2 hover:text-[#088178] transition-colors">
            {item.name || 'Untitled product'}
          </h3>
        </Link>
        <p className="mt-1 text-sm font-bold text-gray-900">
          {formatPrice(item.salePrice ?? item.price)}
        </p>
        {Number(item.price) > Number(item.salePrice) && (
          <p className="text-xs text-gray-400 line-through">{formatPrice(item.price)}</p>
        )}
      </div>

      {/* Qty Controls + Remove */}
      <div className="flex flex-col items-end gap-3 flex-shrink-0">
        {/* Quantity */}
        <div className="flex items-center gap-2 bg-zinc-100 rounded-xl px-2 py-1">
          <button
            onClick={() => decreaseQty(key)}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-600
                       hover:bg-zinc-200 transition-colors"
            title="Decrease"
          >
            <FiMinus className="text-xs" />
          </button>
          <span className="text-sm font-semibold text-gray-800 w-5 text-center">
            {item.quantity}
          </span>
          <button
            onClick={() => increaseQty(key)}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-600
                       hover:bg-zinc-200 transition-colors"
            title="Increase"
          >
            <FiPlus className="text-xs" />
          </button>
        </div>

        {/* Subtotal */}
        <p className="text-sm font-bold text-[#088178]">
          {formatPrice(itemPrice * item.quantity)}
        </p>

        {/* Remove */}
        <button
          onClick={() => removeFromCart(key)}
          className="text-gray-300 hover:text-red-400 transition-colors"
          title="Remove item"
        >
          <FiTrash2 className="text-base" />
        </button>
      </div>
    </div>
  );
};

// ─── Order Summary ────────────────────────────────────────────────────────────
const OrderSummary = ({ cartTotal, itemCount }) => {
  const shipping = cartTotal > 999 ? 0 : 99;
  const grandTotal = cartTotal + shipping;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6
                    shadow-[0_2px_8px_rgba(0,0,0,0.04)] sticky top-24">
      <h2 className="text-base font-bold text-gray-800 mb-5">Order Summary</h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({itemCount} item{itemCount !== 1 ? 's' : ''})</span>
          <span className="font-medium text-gray-800">{formatPrice(cartTotal)}</span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span className={`font-medium ${shipping === 0 ? 'text-[#088178]' : 'text-gray-800'}`}>
            {shipping === 0 ? 'Free' : formatPrice(shipping)}
          </span>
        </div>

        {shipping > 0 && (
          <p className="text-xs text-gray-400">
            Free shipping on orders above ₹999
          </p>
        )}

        <div className="border-t border-gray-100 pt-3 flex justify-between">
          <span className="font-bold text-gray-800">Total</span>
          <span className="font-bold text-gray-900 text-base">{formatPrice(grandTotal)}</span>
        </div>
      </div>

      {/* Checkout Button */}
      <button
        className="mt-6 w-full h-11 bg-gray-900 text-white text-sm font-bold rounded-xl
                   hover:bg-[#088178] transition-colors duration-200"
      >
        Proceed to Checkout
      </button>

      {/* Continue Shopping */}
      <Link
        to="/products"
        className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-400
                   hover:text-gray-600 transition-colors"
      >
        <FiArrowLeft className="text-xs" />
        Continue Shopping
      </Link>
    </div>
  );
};

// ─── Main Cart Page ───────────────────────────────────────────────────────────
const Cart = () => {
  const { items, cartTotal } = useCart();
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <section className="bg-zinc-100 border-b border-zinc-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <FiShoppingCart className="text-gray-700 text-lg" />
          <h1 className="text-base font-bold text-gray-800">
            My Cart
            {itemCount > 0 && (
              <span className="ml-2 text-xs font-semibold bg-zinc-200 border border-zinc-300
                               text-gray-500 px-2.5 py-1 rounded-xl">
                {itemCount} item{itemCount !== 1 ? 's' : ''}
              </span>
            )}
          </h1>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, index) => (
                <CartItem
                  key={item.slug || item.id || item._id || index}
                  item={item}
                />
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <OrderSummary cartTotal={cartTotal} itemCount={itemCount} />
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
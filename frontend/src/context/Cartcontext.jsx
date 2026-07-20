import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

const STORAGE_KEY = 'sportzy_cart';

const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // storage full or unavailable — fail silently
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(loadFromStorage);

  // Sync to localStorage on every change
  useEffect(() => {
    saveToStorage(items);
  }, [items]);

  // Add product — if already in cart, just increase qty
  const addToCart = (product) => {
    setItems((prev) => {
      const key = product.slug || product.id || product._id;
      const existing = prev.find(
        (i) => (i.slug || i.id || i._id) === key
      );
      if (existing) {
        return prev.map((i) =>
          (i.slug || i.id || i._id) === key
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Remove product completely
  const removeFromCart = (productKey) => {
    setItems((prev) =>
      prev.filter((i) => (i.slug || i.id || i._id) !== productKey)
    );
  };

  // Increase quantity
  const increaseQty = (productKey) => {
    setItems((prev) =>
      prev.map((i) =>
        (i.slug || i.id || i._id) === productKey
          ? { ...i, quantity: i.quantity + 1 }
          : i
      )
    );
  };

  // Decrease quantity — remove if goes to 0
  const decreaseQty = (productKey) => {
    setItems((prev) =>
      prev
        .map((i) =>
          (i.slug || i.id || i._id) === productKey
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  // Total items count (for navbar badge)
  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  // Total price
  const cartTotal = items.reduce((sum, i) => {
    const price = Number(i.salePrice ?? i.price ?? 0);
    return sum + price * i.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
};
import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  useCallback,
} from "react";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

/* ---------- storage helpers ---------- */

const GUEST_KEY = "cart_guest";
const LEGACY_KEY = "cart"; // your old single-cart key

// Cart key depends on the logged-in user: cart_10, cart_11 ...
const getCartKey = () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    const id = user?.id ?? user?.userId;
    return id ? `cart_${id}` : GUEST_KEY;
  } catch {
    return GUEST_KEY;
  }
};

const readCart = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Failed to parse saved cart:", err);
    localStorage.removeItem(key); // drop corrupted data instead of crashing
    return [];
  }
};

const writeCart = (key, items) => {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (err) {
    console.error("Failed to save cart:", err);
  }
};

// Initial load (runs once). Also migrates the old "cart" key if present.
const loadInitialCart = () => {
  const key = getCartKey();
  let items = readCart(key);

  if (items.length === 0) {
    const legacy = readCart(LEGACY_KEY);
    if (legacy.length > 0) {
      items = legacy;
      writeCart(key, legacy);
    }
  }
  localStorage.removeItem(LEGACY_KEY);

  return items;
};

/* ---------- provider ---------- */

export const CartProvider = ({ children }) => {
  const [cartKey, setCartKey] = useState(getCartKey);
  const [cartItems, setCartItems] = useState(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Save cart whenever it changes (survives refresh / closing the tab)
  useEffect(() => {
    writeCart(cartKey, cartItems);
  }, [cartItems, cartKey]);

  // Call right AFTER login (after localStorage "user" is set).
  // Loads that user's saved cart and merges any guest cart into it.
  const refreshCartUser = useCallback(() => {
    const newKey = getCartKey();
    let items = readCart(newKey);

    if (newKey !== GUEST_KEY) {
      const guestItems = readCart(GUEST_KEY);

      if (guestItems.length > 0) {
        const merged = [...items];

        guestItems.forEach((g) => {
          const existing = merged.find((m) => m._id === g._id);
          if (existing) {
            existing.quantity += g.quantity;
          } else {
            merged.push(g);
          }
        });

        items = merged;
        localStorage.removeItem(GUEST_KEY);
      }
    }

    setCartKey(newKey);
    setCartItems(items);
  }, []);

  // Call on LOGOUT. This is the only place the saved cart is erased.
  const clearCartOnLogout = useCallback(() => {
    localStorage.removeItem(cartKey);
    localStorage.removeItem(GUEST_KEY);
    setCartItems([]);
    setCartKey(GUEST_KEY);
    setIsCartOpen(false);
  }, [cartKey]);

  // Keep other browser tabs in sync when the user logs in/out there
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "user") {
        const newKey = getCartKey();
        setCartKey(newKey);
        setCartItems(readCart(newKey));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  /* ---------- cart actions ---------- */

  // products use `id` (not `_id`), and we accept the selected `attribute`
  // (color variant) so attributeId is never null.
  // A composite `_id` (productId-attributeId) uniquely identifies each
  // cart line, so two different colors of the same shirt stay separate.
  const addToCart = (product, quantity = 1, attribute = null) => {
    const productId = product.id ?? product._id;
    const resolvedAttribute = attribute || product.attributes?.[0] || null;
    const attributeId = resolvedAttribute?.id ?? null;
    const cartLineId = `${productId}-${attributeId ?? "none"}`;

    const price = parseFloat(product.offerPrice || product.price) || 0;
    const image =
      resolvedAttribute?.image_url ||
      product.attributes?.[0]?.image_url ||
      product.image ||
      "";

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item._id === cartLineId);

      if (existingItem) {
        return prevItems.map((item) =>
          item._id === cartLineId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [
          ...prevItems,
          {
            _id: cartLineId, // unique per product+color variant
            productId, // real product id, sent to order API
            attributeId, // real attribute id, sent to order API
            name: product.name,
            price,
            image,
            quantity,
          },
        ];
      }
    });

    setIsCartOpen(true); // open the sidebar so the user sees it was added
  };

  // Remove item from cart (by composite _id)
  const removeFromCart = (cartLineId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item._id !== cartLineId)
    );
  };

  // Update item quantity (by composite _id)
  const updateQuantity = (cartLineId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartLineId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === cartLineId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Empties the cart (e.g. after order success). Does NOT log the user out.
  const clearCart = () => setCartItems([]);

  // Get total price
  const getCartTotal = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  // Get total items count
  const getCartCount = () =>
    cartItems.reduce((count, item) => count + item.quantity, 0);

  // Toggle cart sidebar
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        toggleCart,
        setIsCartOpen,
        refreshCartUser,
        clearCartOnLogout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
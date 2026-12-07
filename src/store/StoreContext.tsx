import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Product } from "@/data/store";

export type CartItem = { product: Product; quantity: number; variant: number };
type StoreValue = {
  cart: CartItem[];
  wishlist: number[];
  cartOpen: boolean;
  quickView: Product | null;
  addToCart: (product: Product, variant?: number, quantity?: number) => void;
  setQuantity: (id: number, quantity: number, variant: number) => void;
  removeFromCart: (id: number, variant: number) => void;
  toggleWishlist: (id: number) => void;
  setCartOpen: (open: boolean) => void;
  setQuickView: (product: Product | null) => void;
  itemCount: number;
  subtotal: number;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("nira-cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("nira-wishlist") || "[]"));
    } catch {
      /* start clean when browser storage is unavailable */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("nira-cart", JSON.stringify(cart));
  }, [cart, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem("nira-wishlist", JSON.stringify(wishlist));
  }, [wishlist, ready]);

  const addToCart = (product: Product, variant = 0, quantity = 1) => {
    setCart((items) => {
      const existing = items.find(
        (item) => item.product.id === product.id && item.variant === variant,
      );
      return existing
        ? items.map((item) =>
            item === existing ? { ...item, quantity: item.quantity + quantity } : item,
          )
        : [...items, { product, quantity, variant }];
    });
    setCartOpen(true);
  };
  const setQuantity = (id: number, quantity: number, variant: number) =>
    setCart((items) =>
      quantity <= 0
        ? items.filter((i) => !(i.product.id === id && i.variant === variant))
        : items.map((i) => (i.product.id === id && i.variant === variant ? { ...i, quantity } : i)),
    );
  const removeFromCart = (id: number, variant: number) => setQuantity(id, 0, variant);
  const toggleWishlist = (id: number) =>
    setWishlist((items) => (items.includes(id) ? items.filter((x) => x !== id) : [...items, id]));
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) =>
      sum + item.product.price * item.product.variants[item.variant].multiplier * item.quantity,
    0,
  );
  const value = {
    cart,
    wishlist,
    cartOpen,
    quickView,
    addToCart,
    setQuantity,
    removeFromCart,
    toggleWishlist,
    setCartOpen,
    setQuickView,
    itemCount,
    subtotal,
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used within StoreProvider");
  return value;
}

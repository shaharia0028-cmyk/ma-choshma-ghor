"use client";

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import toast from "react-hot-toast";
import { CartLine, Product } from "@/types";
import { products as catalogue } from "@/data/mock";

interface CartContextValue {
  lines: CartLine[];
  addItem: (product: Product, variantId: string, quantity?: number) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const STORAGE_KEY = "mcg_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore corrupt cart state */
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const addItem = (product: Product, variantId: string, quantity = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === product.id && l.variantId === variantId);
      if (existing) {
        return prev.map((l) =>
          l.productId === product.id && l.variantId === variantId
            ? { ...l, quantity: l.quantity + quantity }
            : l
        );
      }
      return [...prev, { productId: product.id, variantId, quantity }];
    });
    toast.success(`${product.name} added to cart`);
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((l) => !(l.productId === productId && l.variantId === variantId))
        : prev.map((l) =>
            l.productId === productId && l.variantId === variantId ? { ...l, quantity } : l
          )
    );
  };

  const removeItem = (productId: string, variantId: string) => {
    setLines((prev) => prev.filter((l) => !(l.productId === productId && l.variantId === variantId)));
    toast("Removed from cart", { icon: "🗑️" });
  };

  const clearCart = () => setLines([]);

  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);

  const subtotal = lines.reduce((sum, l) => {
    const product = catalogue.find((p) => p.id === l.productId);
    return product ? sum + product.price * l.quantity : sum;
  }, 0);

  const value = useMemo(
    () => ({ lines, addItem, updateQuantity, removeItem, clearCart, itemCount, subtotal }),
    [lines]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

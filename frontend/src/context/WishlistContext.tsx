"use client";

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import toast from "react-hot-toast";

interface WishlistContextValue {
  ids: string[];
  toggle: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);
const STORAGE_KEY = "mcg_wishlist";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setIds(JSON.parse(raw));
    } catch {
      /* ignore corrupt wishlist state */
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }, [ids, hydrated]);

  const toggle = (productId: string, productName?: string) => {
    setIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        toast(`${productName ?? "Item"} removed from wishlist`, { icon: "💔" });
        return prev.filter((id) => id !== productId);
      }
      toast.success(`${productName ?? "Item"} added to wishlist`);
      return [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => ids.includes(productId);

  const value = useMemo(() => ({ ids, toggle, isWishlisted }), [ids]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}

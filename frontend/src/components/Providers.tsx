"use client";

import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { AuthProvider } from "@/context/AuthContext";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#0E0E10",
                color: "#F8F7F4",
                fontFamily: "var(--font-inter)",
                fontSize: "14px",
                borderRadius: "8px",
              },
              success: { iconTheme: { primary: "#B5733A", secondary: "#F8F7F4" } },
            }}
          />
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}

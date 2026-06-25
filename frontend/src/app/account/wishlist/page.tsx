"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { products as catalogue } from "@/data/mock";
import { ProductCard } from "@/components/ui/ProductCard";

export default function WishlistPage() {
  const { ids } = useWishlist();
  const wishlisted = catalogue.filter((p) => ids.includes(p.id));

  if (wishlisted.length === 0) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <Heart size={40} className="text-charcoal/25" />
        <p className="mt-3 text-sm text-charcoal/55">Your wishlist is empty.</p>
        <Link href="/shop" className="mt-4 text-sm font-medium text-copper-600 hover:underline">Discover Products</Link>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-6 text-sm text-charcoal/60">{wishlisted.length} saved {wishlisted.length === 1 ? "item" : "items"}</p>
      <div className="grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3">
        {wishlisted.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

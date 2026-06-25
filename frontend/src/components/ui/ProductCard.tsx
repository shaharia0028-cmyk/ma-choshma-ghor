"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Product } from "@/types";
import { formatBDT, discountPercent } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { Rating } from "./Rating";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { isWishlisted, toggle } = useWishlist();
  const { addItem } = useCart();
  const wishlisted = isWishlisted(product.id);
  const discount = discountPercent(product.price, product.compareAtPrice);
  const secondImage = product.images[1] ?? product.images[0];

  return (
    <div className="group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-mist">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <Image
            src={product.images[0].url}
            alt={product.images[0].alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-opacity duration-500 group-hover:opacity-0"
          />
          <Image
            src={secondImage.url}
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </Link>

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-paper">
              New
            </span>
          )}
          {discount && (
            <span className="rounded-full bg-copper-500 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
              -{discount}%
            </span>
          )}
        </div>

        <button
          onClick={() => toggle(product.id, product.name)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-card backdrop-blur transition-transform hover:scale-105"
        >
          <Heart size={16} className={cn(wishlisted ? "fill-copper-500 text-copper-500" : "text-ink")} />
        </button>

        <button
          onClick={() => addItem(product, product.variants[0].id)}
          className="absolute inset-x-3 bottom-3 translate-y-12 rounded bg-ink py-2.5 text-xs font-semibold uppercase tracking-wide text-paper opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-copper-600"
        >
          Quick Add
        </button>
      </div>

      <Link href={`/product/${product.slug}`} className="mt-3">
        <p className="text-[11px] uppercase tracking-wide text-charcoal/50">{product.brand}</p>
        <h3 className="mt-0.5 text-sm font-medium text-ink line-clamp-1">{product.name}</h3>
        <Rating value={product.rating} count={product.reviewCount} className="mt-1" />
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-sm font-semibold text-ink">{formatBDT(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-xs text-charcoal/40 line-through">{formatBDT(product.compareAtPrice)}</span>
          )}
        </div>
      </Link>
    </div>
  );
}

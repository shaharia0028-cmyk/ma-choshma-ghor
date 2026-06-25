"use client";

import { useState } from "react";
import { Heart, ShieldCheck, Truck } from "lucide-react";
import { Product } from "@/types";
import { formatBDT, discountPercent } from "@/lib/utils";
import { ProductGallery } from "./ProductGallery";
import { VariantSelector } from "./VariantSelector";
import { Rating } from "@/components/ui/Rating";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";

export function ProductDetailClient({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const discount = discountPercent(product.price, product.compareAtPrice);

  return (
    <div className="container-content py-10 lg:py-14">
      <div className="grid gap-12 lg:grid-cols-2">
        <ProductGallery images={product.images} productName={product.name} />

        <div>
          <p className="text-xs uppercase tracking-wide text-charcoal/50">{product.brand}</p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
            {product.name}
          </h1>
          <Rating value={product.rating} count={product.reviewCount} className="mt-2" />

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold text-ink">{formatBDT(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-base text-charcoal/40 line-through">
                {formatBDT(product.compareAtPrice)}
              </span>
            )}
            {discount && (
              <span className="rounded-full bg-copper-50 px-2.5 py-1 text-xs font-semibold text-copper-700">
                Save {discount}%
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-charcoal/70">{product.shortDescription}</p>

          <div className="mt-6">
            <VariantSelector
              variants={product.variants}
              selected={selectedVariant}
              onSelect={setSelectedVariant}
              quantity={quantity}
              onQuantityChange={setQuantity}
            />
          </div>

          <div className="mt-7 flex gap-3">
            <Button
              size="lg"
              className="flex-1"
              disabled={selectedVariant.stock === 0}
              onClick={() => addItem(product, selectedVariant.id, quantity)}
            >
              {selectedVariant.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </Button>
            <button
              onClick={() => toggle(product.id, product.name)}
              aria-label="Toggle wishlist"
              aria-pressed={isWishlisted(product.id)}
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded border border-ink/15 hover:border-ink"
            >
              <Heart
                size={18}
                className={cn(isWishlisted(product.id) ? "fill-copper-500 text-copper-500" : "text-ink")}
              />
            </button>
          </div>

          <div className="mt-6 space-y-2.5 rounded-lg bg-mist/60 p-4">
            <div className="flex items-center gap-2.5 text-xs text-charcoal/70">
              <Truck size={15} className="text-pine-600" /> Delivered in 3–5 business days nationwide
            </div>
            {product.uvProtection && (
              <div className="flex items-center gap-2.5 text-xs text-charcoal/70">
                <ShieldCheck size={15} className="text-pine-600" /> Genuine UV400 protection, lab tested
              </div>
            )}
          </div>

          {(product.frameShape || product.material) && (
            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-ink/10 pt-6 text-sm">
              {product.frameShape && (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-charcoal/45">Frame Shape</dt>
                  <dd className="mt-0.5 text-ink">{product.frameShape}</dd>
                </div>
              )}
              {product.material && (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-charcoal/45">Material</dt>
                  <dd className="mt-0.5 text-ink">{product.material}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
      </div>

      <div className="mt-14 max-w-3xl border-t border-ink/10 pt-10">
        <h2 className="text-lg font-semibold text-ink">Product Details</h2>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{product.description}</p>
      </div>
    </div>
  );
}

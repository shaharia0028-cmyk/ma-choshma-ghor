"use client";

import Link from "next/link";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { products as catalogue } from "@/data/mock";
import { formatBDT } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export default function CartPage() {
  const { lines, updateQuantity, removeItem, subtotal, itemCount } = useCart();

  const SHIPPING_THRESHOLD = 3000;
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : 120;
  const total = subtotal + shipping;

  if (itemCount === 0) {
    return (
      <div className="container-content flex flex-col items-center py-32 text-center">
        <p className="text-4xl">🛍️</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink">Your cart is empty</h1>
        <p className="mt-2 text-sm text-charcoal/60">Add a few pairs and come back here.</p>
        <Link href="/shop" className="mt-6">
          <Button size="lg">Shop Now</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container-content py-10 lg:py-14">
      <h1 className="font-display text-2xl font-semibold text-ink">Your Cart ({itemCount})</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        {/* Line items */}
        <div className="divide-y divide-ink/8">
          {lines.map((line) => {
            const product = catalogue.find((p) => p.id === line.productId);
            const variant = product?.variants.find((v) => v.id === line.variantId);
            if (!product || !variant) return null;

            return (
              <div key={`${line.productId}-${line.variantId}`} className="flex gap-5 py-6">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-mist">
                  <Image
                    src={product.images[0].url}
                    alt={product.images[0].alt}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={`/product/${product.slug}`}
                        className="text-sm font-medium text-ink hover:text-copper-600"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-charcoal/55">{variant.label}</p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-ink">
                      {formatBDT(product.price * line.quantity)}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="inline-flex items-center rounded border border-ink/15">
                      <button
                        onClick={() => updateQuantity(line.productId, line.variantId, line.quantity - 1)}
                        className="flex h-8 w-8 items-center justify-center text-sm hover:bg-mist"
                        aria-label="Decrease"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm">{line.quantity}</span>
                      <button
                        onClick={() => updateQuantity(line.productId, line.variantId, line.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center text-sm hover:bg-mist"
                        aria-label="Increase"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(line.productId, line.variantId)}
                      aria-label="Remove item"
                      className="text-charcoal/40 hover:text-red-500"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order summary */}
        <div className="h-fit rounded-xl border border-ink/10 bg-white p-6">
          <h2 className="text-base font-semibold text-ink">Order Summary</h2>

          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-charcoal/65">Subtotal</dt>
              <dd className="font-medium">{formatBDT(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-charcoal/65">Shipping</dt>
              <dd className="font-medium">
                {shipping === 0 ? (
                  <span className="text-pine-600">Free</span>
                ) : (
                  formatBDT(shipping)
                )}
              </dd>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-charcoal/50">
                Add {formatBDT(SHIPPING_THRESHOLD - subtotal)} more for free shipping
              </p>
            )}
            <div className="flex justify-between border-t border-ink/10 pt-3 text-base font-semibold">
              <dt>Total</dt>
              <dd>{formatBDT(total)}</dd>
            </div>
          </dl>

          <Link href="/checkout" className="mt-5 block">
            <Button size="lg" className="w-full">Proceed to Checkout</Button>
          </Link>
          <Link href="/shop" className="mt-3 block text-center text-xs text-copper-600 hover:underline">
            Continue Shopping
          </Link>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {["SSLCommerz", "bKash", "Nagad", "COD"].map((m) => (
              <span key={m} className="rounded border border-ink/12 px-2 py-1 text-[10px] text-charcoal/55">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

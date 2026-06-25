import { Rating } from "@/components/ui/Rating";
import { Product } from "@/types";

export function ReviewsSection({ product }: { product: Product }) {
  return (
    <section id="reviews" className="border-t border-ink/10 py-12">
      <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
        <div className="shrink-0 sm:w-56">
          <p className="text-4xl font-semibold text-ink">{product.rating.toFixed(1)}</p>
          <Rating value={product.rating} size={16} className="mt-2" />
          <p className="mt-1 text-sm text-charcoal/60">Based on {product.reviewCount} reviews</p>
        </div>

        <div className="flex-1">
          {product.reviews.length === 0 ? (
            <p className="text-sm text-charcoal/60">
              No written reviews yet for this product — be the first to share your experience after
              your order arrives.
            </p>
          ) : (
            <ul className="space-y-6">
              {product.reviews.map((r) => (
                <li key={r.id} className="border-b border-ink/5 pb-6 last:border-0">
                  <div className="flex items-center justify-between">
                    <Rating value={r.rating} size={13} />
                    {r.verified && (
                      <span className="text-xs font-medium text-pine-600">Verified Purchase</span>
                    )}
                  </div>
                  <h4 className="mt-2 text-sm font-semibold text-ink">{r.title}</h4>
                  <p className="mt-1 text-sm text-charcoal/70">{r.comment}</p>
                  <p className="mt-2 text-xs text-charcoal/40">
                    {r.author} · {r.createdAt}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

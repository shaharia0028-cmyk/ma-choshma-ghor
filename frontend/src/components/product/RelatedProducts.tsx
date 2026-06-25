import { Product } from "@/types";
import { ProductCard } from "@/components/ui/ProductCard";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section className="border-t border-ink/10 py-12">
      <h2 className="text-xl font-semibold text-ink">You may also like</h2>
      <div className="mt-6 grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

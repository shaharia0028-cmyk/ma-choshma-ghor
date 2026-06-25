import Link from "next/link";
import { products } from "@/data/mock";
import { ProductCard } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/Button";

export function FeaturedProducts() {
  const featured = products.filter((p) => p.isBestSeller || p.isNew).slice(0, 4);

  return (
    <section className="bg-mist/50 py-16 lg:py-24">
      <div className="container-content">
        <div className="flex items-end justify-between">
          <div>
            <span className="eyebrow">Best Sellers</span>
            <h2 className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">Loved by our customers</h2>
          </div>
          <Link href="/shop" className="hidden sm:block">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <Link href="/shop" className="mt-8 block sm:hidden">
          <Button variant="outline" className="w-full">
            View All Products
          </Button>
        </Link>
      </div>
    </section>
  );
}

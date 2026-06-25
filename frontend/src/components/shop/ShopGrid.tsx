"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Product, CategorySlug } from "@/types";
import { ProductCard } from "@/components/ui/ProductCard";
import { cn } from "@/lib/utils";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "newest", label: "Newest" },
] as const;

type SortValue = (typeof sortOptions)[number]["value"];

export function ShopGrid({
  products,
  title,
  description,
}: {
  products: Product[];
  title: string;
  description?: string;
}) {
  const [sort, setSort] = useState<SortValue>("featured");
  const [priceMax, setPriceMax] = useState(5000);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= priceMax && (!inStockOnly || p.inStock));
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      default:
        list = [...list].sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
    }
    return list;
  }, [products, sort, priceMax, inStockOnly]);

  return (
    <div className="container-content py-10 lg:py-14">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-semibold text-ink">{title}</h1>
        {description && <p className="mt-2 text-sm text-charcoal/65">{description}</p>}
      </div>

      <div className="mt-8 flex items-center justify-between border-y border-ink/10 py-3">
        <button
          onClick={() => setFiltersOpen((o) => !o)}
          className="flex items-center gap-2 text-sm font-medium text-ink lg:hidden"
        >
          <SlidersHorizontal size={15} /> Filters
        </button>
        <p className="hidden text-sm text-charcoal/60 lg:block">{filtered.length} products</p>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortValue)}
          className="rounded border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-copper-500"
          aria-label="Sort products"
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              Sort: {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[220px_1fr]">
        <aside className={cn("lg:block", filtersOpen ? "block" : "hidden")}>
          <div className="flex items-center justify-between lg:hidden">
            <h2 className="text-sm font-semibold">Filters</h2>
            <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
              <X size={18} />
            </button>
          </div>

          <div className="mt-4 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                Max Price: ৳{priceMax.toLocaleString()}
              </h3>
              <input
                type="range"
                min={500}
                max={5000}
                step={100}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="mt-3 w-full accent-copper-500"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-charcoal/80">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-4 w-4 accent-copper-500"
              />
              In stock only
            </label>
          </div>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-sm text-charcoal/60">No products match these filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

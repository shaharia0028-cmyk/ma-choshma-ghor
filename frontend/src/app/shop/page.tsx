import type { Metadata } from "next";
import { products } from "@/data/mock";
import { ShopGrid } from "@/components/shop/ShopGrid";

export const metadata: Metadata = {
  title: "Shop All Eyewear",
  description:
    "Browse the full Ma Choshma Ghor collection — sunglasses, power glasses, and contact lenses, all in one place.",
};

export default function ShopPage() {
  return (
    <ShopGrid
      products={products}
      title="Shop All Eyewear"
      description="Sunglasses, power glasses, and contact lenses — browse the complete collection."
    />
  );
}

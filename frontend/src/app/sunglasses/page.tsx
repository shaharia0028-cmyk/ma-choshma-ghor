import type { Metadata } from "next";
import { getProductsByCategory } from "@/data/mock";
import { ShopGrid } from "@/components/shop/ShopGrid";

export const metadata: Metadata = {
  title: "Sunglasses",
  description:
    "Shop premium polarized sunglasses with genuine UV400 protection — aviator, round, and square frames.",
};

export default function SunglassesPage() {
  return (
    <ShopGrid
      products={getProductsByCategory("sunglasses")}
      title="Sunglasses"
      description="Polarized, UV400-rated frames in classic and modern silhouettes."
    />
  );
}

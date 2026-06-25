import type { Metadata } from "next";
import { getProductsByCategory } from "@/data/mock";
import { ShopGrid } from "@/components/shop/ShopGrid";

export const metadata: Metadata = {
  title: "Power Glasses",
  description:
    "Shop prescription power glasses — single-vision, progressive, and blue-light filtering lenses fitted to your eyes.",
};

export default function PowerGlassesPage() {
  return (
    <ShopGrid
      products={getProductsByCategory("power-glasses")}
      title="Power Glasses"
      description="Single-vision, progressive, and blue-light lenses, fitted to your exact prescription."
    />
  );
}

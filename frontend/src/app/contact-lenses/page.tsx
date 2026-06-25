import type { Metadata } from "next";
import { getProductsByCategory } from "@/data/mock";
import { ShopGrid } from "@/components/shop/ShopGrid";

export const metadata: Metadata = {
  title: "Contact Lenses",
  description:
    "Shop daily, monthly, and toric contact lenses for everyday comfort, with genuine UV-blocking protection.",
};

export default function ContactLensesPage() {
  return (
    <ShopGrid
      products={getProductsByCategory("contact-lenses")}
      title="Contact Lenses"
      description="Daily, monthly, and toric lenses for everyday comfort."
    />
  );
}

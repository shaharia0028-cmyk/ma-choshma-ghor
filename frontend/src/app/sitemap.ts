import { MetadataRoute } from "next";
import { products } from "@/data/mock";

const BASE = "https://machoshmaghor.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "/", "/shop", "/sunglasses", "/power-glasses", "/contact-lenses",
    "/about", "/contact", "/faq", "/blog",
    "/privacy-policy", "/terms-conditions", "/shipping-policy", "/return-policy",
  ].map((path) => ({ url: `${BASE}${path}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: path === "/" ? 1 : 0.8 }));

  const productPages = products.map((p) => ({
    url: `${BASE}/product/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...productPages];
}

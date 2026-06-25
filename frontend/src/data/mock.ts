import { Product } from "@/types";

const img = (seed: string) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=900&q=80`;

export const products: Product[] = [
  {
    id: "p1",
    slug: "aviator-classic-gold",
    name: "Aviator Classic",
    brand: "MCG Originals",
    category: "sunglasses",
    shortDescription: "Timeless teardrop aviator with polarized green lenses.",
    description:
      "The Aviator Classic is built on a double-bridge metal frame with polarized, UV400-rated lenses that cut glare without distorting colour. A spring hinge keeps the fit comfortable through long days outdoors.",
    price: 2890,
    compareAtPrice: 3600,
    currency: "BDT",
    images: [
      { id: "i1", url: img("photo-1572635196237-14b3f281503f"), alt: "Aviator Classic gold frame, front view" },
      { id: "i2", url: img("photo-1577803645773-f96470509666"), alt: "Aviator Classic, angled view" },
    ],
    variants: [
      { id: "v1", label: "Gold / Green Lens", color: "Gold", colorHex: "#C68F54", stock: 14 },
      { id: "v2", label: "Black / Grey Lens", color: "Black", colorHex: "#0E0E10", stock: 9 },
    ],
    rating: 4.7,
    reviewCount: 128,
    reviews: [],
    tags: ["polarized", "uv400", "metal-frame"],
    frameShape: "Aviator",
    material: "Stainless Steel",
    uvProtection: true,
    inStock: true,
    isBestSeller: true,
  },
  {
    id: "p2",
    slug: "horizon-square-tortoise",
    name: "Horizon Square",
    brand: "MCG Originals",
    category: "sunglasses",
    shortDescription: "Bold square acetate frame in a hand-finished tortoise pattern.",
    description:
      "Cut from Italian acetate and finished by hand, Horizon Square pairs a confident silhouette with lightweight comfort. Lenses are polarized and treated with an anti-scratch coating.",
    price: 3250,
    currency: "BDT",
    images: [
      { id: "i1", url: img("photo-1511499767150-a48a237f0083"), alt: "Horizon Square tortoise frame" },
    ],
    variants: [{ id: "v1", label: "Tortoise", color: "Tortoise", colorHex: "#B5733A", stock: 20 }],
    rating: 4.5,
    reviewCount: 76,
    reviews: [],
    tags: ["polarized", "acetate"],
    frameShape: "Square",
    material: "Acetate",
    uvProtection: true,
    inStock: true,
    isNew: true,
  },
  {
    id: "p3",
    slug: "meridian-blue-light-rx",
    name: "Meridian Blue-Light",
    brand: "MCG Vision",
    category: "power-glasses",
    shortDescription: "Lightweight TR90 frame with blue-light filtering lenses, ready for your prescription.",
    description:
      "Meridian is built for screen-heavy days: a flexible TR90 frame that barely registers on your face, paired with blue-light filtering lenses available in your exact power. Single-vision and progressive options at checkout.",
    price: 1990,
    compareAtPrice: 2500,
    currency: "BDT",
    images: [{ id: "i1", url: img("photo-1633621641958-aa0bb471a5dd"), alt: "Meridian power glasses front view" }],
    variants: [
      { id: "v1", label: "Matte Black", color: "Matte Black", colorHex: "#2C2C30", stock: 30 },
      { id: "v2", label: "Crystal Clear", color: "Crystal", colorHex: "#EEEDE8", stock: 18 },
    ],
    rating: 4.8,
    reviewCount: 214,
    reviews: [],
    tags: ["blue-light", "prescription", "tr90"],
    frameShape: "Rectangle",
    material: "TR90",
    inStock: true,
    isBestSeller: true,
  },
  {
    id: "p4",
    slug: "daily-clear-toric-lens",
    name: "Daily Clear Toric",
    brand: "MCG Vision",
    category: "contact-lenses",
    shortDescription: "Daily disposable toric contact lenses for astigmatism, box of 30.",
    description:
      "Daily Clear Toric lenses stabilise quickly for sharp, consistent vision even with astigmatism. Each lens is worn once and discarded, so there's no cleaning routine and a lower risk of irritation.",
    price: 1450,
    currency: "BDT",
    images: [{ id: "i1", url: img("photo-1574258495973-f010dfbb5371"), alt: "Contact lens packaging" }],
    variants: [{ id: "v1", label: "Box of 30", color: "Clear", colorHex: "#EEEDE8", stock: 50, power: "Custom" }],
    rating: 4.6,
    reviewCount: 92,
    reviews: [],
    tags: ["daily", "toric", "astigmatism"],
    inStock: true,
  },
  {
    id: "p5",
    slug: "drift-round-sun",
    name: "Drift Round",
    brand: "MCG Originals",
    category: "sunglasses",
    shortDescription: "Slim round metal sunglasses with gradient grey lenses.",
    description:
      "Drift Round keeps things minimal: a slim titanium-alloy frame and gradient lenses that soften light from the top down. A favourite for everyday city wear.",
    price: 2450,
    currency: "BDT",
    images: [{ id: "i1", url: img("photo-1577744486770-020f9475a73a"), alt: "Drift Round sunglasses" }],
    variants: [{ id: "v1", label: "Silver / Grey Gradient", color: "Silver", colorHex: "#C9CCC8", stock: 11 }],
    rating: 4.4,
    reviewCount: 41,
    reviews: [],
    tags: ["titanium", "gradient-lens"],
    frameShape: "Round",
    material: "Titanium Alloy",
    uvProtection: true,
    inStock: true,
  },
  {
    id: "p6",
    slug: "monthly-hydra-lens",
    name: "Monthly HydraSoft",
    brand: "MCG Vision",
    category: "contact-lenses",
    shortDescription: "Monthly disposable lenses with 55% water content for all-day comfort.",
    description:
      "HydraSoft monthlies hold moisture across long wear days thanks to a 55% water-content matrix, with a UV-blocking layer built into every lens.",
    price: 980,
    currency: "BDT",
    images: [{ id: "i1", url: img("photo-1587854692152-cbe660dbde88"), alt: "Monthly contact lens box" }],
    variants: [{ id: "v1", label: "Box of 6", color: "Clear", colorHex: "#EEEDE8", stock: 60, power: "Custom" }],
    rating: 4.5,
    reviewCount: 58,
    reviews: [],
    tags: ["monthly", "uv-block"],
    inStock: true,
  },
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const getProductsByCategory = (category: string) =>
  products.filter((p) => p.category === category);

export const getRelatedProducts = (product: Product, limit = 4) =>
  products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);

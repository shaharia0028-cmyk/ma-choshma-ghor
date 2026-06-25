import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Categories
  const [sunglasses, powerGlasses, contactLenses] = await Promise.all([
    prisma.category.upsert({ where: { slug: "sunglasses" }, update: {}, create: { name: "Sunglasses", slug: "sunglasses" } }),
    prisma.category.upsert({ where: { slug: "power-glasses" }, update: {}, create: { name: "Power Glasses", slug: "power-glasses" } }),
    prisma.category.upsert({ where: { slug: "contact-lenses" }, update: {}, create: { name: "Contact Lenses", slug: "contact-lenses" } }),
  ]);

  // Admin user
  const adminHash = await bcrypt.hash("Admin@123", 12);
  await prisma.user.upsert({
    where: { email: "admin@machoshmaghor.com" },
    update: {},
    create: {
      fullName: "MCG Admin",
      email: "admin@machoshmaghor.com",
      phone: "01700000001",
      passwordHash: adminHash,
      emailVerified: true,
      role: "ADMIN",
    },
  });

  // Coupons
  await prisma.coupon.upsert({
    where: { code: "FIRST200" },
    update: {},
    create: { code: "FIRST200", type: "FLAT", value: 200, minOrder: 1000, maxUses: 1000, isActive: true, expiresAt: new Date("2025-12-31") },
  });
  await prisma.coupon.upsert({
    where: { code: "SUMMER10" },
    update: {},
    create: { code: "SUMMER10", type: "PERCENTAGE", value: 10, minOrder: 2000, isActive: true, expiresAt: new Date("2025-08-31") },
  });

  // Sample products
  const productData = [
    {
      name: "Aviator Classic",
      slug: "aviator-classic-gold",
      brand: "MCG Originals",
      shortDescription: "Timeless teardrop aviator with polarized green lenses.",
      description: "The Aviator Classic is built on a double-bridge metal frame with polarized, UV400-rated lenses.",
      price: 2890,
      compareAtPrice: 3600,
      categoryId: sunglasses.id,
      frameShape: "Aviator",
      material: "Stainless Steel",
      uvProtection: true,
      inStock: true,
      isBestSeller: true,
      tags: ["polarized", "uv400", "metal-frame"],
      images: [
        { url: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=900&q=80", alt: "Aviator Classic gold frame", order: 0 },
      ],
      variants: [
        { label: "Gold / Green Lens", color: "Gold", colorHex: "#C68F54", stock: 14 },
        { label: "Black / Grey Lens", color: "Black", colorHex: "#0E0E10", stock: 9 },
      ],
    },
    {
      name: "Horizon Square",
      slug: "horizon-square-tortoise",
      brand: "MCG Originals",
      shortDescription: "Bold square acetate frame in a hand-finished tortoise pattern.",
      description: "Cut from Italian acetate and finished by hand, Horizon Square pairs a confident silhouette with lightweight comfort.",
      price: 3250,
      categoryId: sunglasses.id,
      frameShape: "Square",
      material: "Acetate",
      uvProtection: true,
      inStock: true,
      isNew: true,
      tags: ["polarized", "acetate"],
      images: [
        { url: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&q=80", alt: "Horizon Square tortoise", order: 0 },
      ],
      variants: [{ label: "Tortoise", color: "Tortoise", colorHex: "#B5733A", stock: 20 }],
    },
    {
      name: "Meridian Blue-Light",
      slug: "meridian-blue-light-rx",
      brand: "MCG Vision",
      shortDescription: "Lightweight TR90 frame with blue-light filtering lenses.",
      description: "Meridian is built for screen-heavy days: a flexible TR90 frame paired with blue-light filtering lenses.",
      price: 1990,
      compareAtPrice: 2500,
      categoryId: powerGlasses.id,
      frameShape: "Rectangle",
      material: "TR90",
      inStock: true,
      isBestSeller: true,
      tags: ["blue-light", "prescription", "tr90"],
      images: [
        { url: "https://images.unsplash.com/photo-1633621641958-aa0bb471a5dd?w=900&q=80", alt: "Meridian power glasses", order: 0 },
      ],
      variants: [
        { label: "Matte Black", color: "Matte Black", colorHex: "#2C2C30", stock: 30 },
        { label: "Crystal Clear", color: "Crystal", colorHex: "#EEEDE8", stock: 18 },
      ],
    },
    {
      name: "Daily Clear Toric",
      slug: "daily-clear-toric-lens",
      brand: "MCG Vision",
      shortDescription: "Daily disposable toric contact lenses for astigmatism, box of 30.",
      description: "Daily Clear Toric lenses stabilise quickly for sharp, consistent vision even with astigmatism.",
      price: 1450,
      categoryId: contactLenses.id,
      inStock: true,
      tags: ["daily", "toric", "astigmatism"],
      images: [
        { url: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=900&q=80", alt: "Contact lens packaging", order: 0 },
      ],
      variants: [{ label: "Box of 30", color: "Clear", colorHex: "#EEEDE8", stock: 50, power: "Custom" }],
    },
  ];

  for (const p of productData) {
    const { images, variants, ...productFields } = p;
    const existing = await prisma.product.findUnique({ where: { slug: p.slug } });
    if (!existing) {
      await prisma.product.create({
        data: {
          ...productFields,
          images: { create: images },
          variants: { create: variants },
        },
      });
      console.log(`  ✅ Created product: ${p.name}`);
    }
  }

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());

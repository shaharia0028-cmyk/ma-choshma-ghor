import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../config/prisma";
import { AppError } from "../middleware/errorHandler";

const listSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(48).default(12),
  category: z.string().optional(),
  search: z.string().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  sort: z.enum(["featured", "price-asc", "price-desc", "rating", "newest"]).default("featured"),
  inStock: z.coerce.boolean().optional(),
});

export async function listProducts(req: Request, res: Response) {
  const q = listSchema.parse(req.query);
  const skip = (q.page - 1) * q.limit;

  const where: any = {};
  if (q.category) where.category = { slug: q.category };
  if (q.search) where.OR = [
    { name: { contains: q.search, mode: "insensitive" } },
    { brand: { contains: q.search, mode: "insensitive" } },
    { tags: { has: q.search.toLowerCase() } },
  ];
  if (q.minPrice !== undefined) where.price = { ...where.price, gte: q.minPrice };
  if (q.maxPrice !== undefined) where.price = { ...where.price, lte: q.maxPrice };
  if (q.inStock !== undefined) where.inStock = q.inStock;

  const orderBy: any =
    q.sort === "price-asc" ? { price: "asc" } :
    q.sort === "price-desc" ? { price: "desc" } :
    q.sort === "newest" ? { createdAt: "desc" } :
    q.sort === "rating" ? { reviews: { _count: "desc" } } :
    { isBestSeller: "desc" };

  const [total, items] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: q.limit,
      include: {
        images: { orderBy: { order: "asc" }, take: 2 },
        variants: true,
        category: { select: { slug: true, name: true } },
        _count: { select: { reviews: true } },
      },
    }),
  ]);

  res.json({ data: items, pagination: { total, page: q.page, limit: q.limit, pages: Math.ceil(total / q.limit) } });
}

export async function getProduct(req: Request, res: Response) {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.slug },
    include: {
      images: { orderBy: { order: "asc" } },
      variants: true,
      category: true,
      reviews: {
        include: { user: { select: { fullName: true } } },
        orderBy: { createdAt: "desc" },
        take: 20,
      },
    },
  });
  if (!product) throw new AppError("Product not found", 404);
  res.json({ data: product });
}

export async function createProduct(req: Request, res: Response) {
  const product = await prisma.product.create({
    data: req.body,
    include: { images: true, variants: true },
  });
  res.status(201).json({ data: product });
}

export async function updateProduct(req: Request, res: Response) {
  const product = await prisma.product.update({
    where: { id: req.params.id },
    data: req.body,
  });
  res.json({ data: product });
}

export async function deleteProduct(req: Request, res: Response) {
  await prisma.product.delete({ where: { id: req.params.id } });
  res.json({ message: "Product deleted" });
}

export async function searchProducts(req: Request, res: Response) {
  const { q } = z.object({ q: z.string().min(1) }).parse(req.query);
  const results = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { brand: { contains: q, mode: "insensitive" } },
        { tags: { has: q.toLowerCase() } },
      ],
    },
    include: { images: { take: 1 }, category: { select: { slug: true } } },
    take: 10,
  });
  res.json({ data: results });
}

import { Response } from "express";
import { z } from "zod";
import { prisma } from "../config/prisma";
import { AppError } from "../middleware/errorHandler";
import type { AuthRequest } from "../middleware/auth";

// ── Cart ─────────────────────────────────────────────

export async function getCart(req: AuthRequest, res: Response) {
  const items = await prisma.cartItem.findMany({
    where: { userId: req.user!.id },
    include: {
      product: { include: { images: { take: 1 } } },
      variant: true,
    },
  });
  res.json({ data: items });
}

export async function upsertCartItem(req: AuthRequest, res: Response) {
  const { productId, variantId, quantity } = z.object({
    productId: z.string(),
    variantId: z.string(),
    quantity: z.number().int().min(1),
  }).parse(req.body);

  const variant = await prisma.productVariant.findUnique({ where: { id: variantId } });
  if (!variant) throw new AppError("Variant not found", 404);
  if (variant.stock < quantity) throw new AppError("Insufficient stock", 400);

  const item = await prisma.cartItem.upsert({
    where: { userId_productId_variantId: { userId: req.user!.id, productId, variantId } },
    update: { quantity },
    create: { userId: req.user!.id, productId, variantId, quantity },
  });
  res.json({ data: item });
}

export async function removeCartItem(req: AuthRequest, res: Response) {
  await prisma.cartItem.deleteMany({
    where: { userId: req.user!.id, productId: req.params.productId, variantId: req.params.variantId },
  });
  res.json({ message: "Removed from cart" });
}

export async function clearCart(req: AuthRequest, res: Response) {
  await prisma.cartItem.deleteMany({ where: { userId: req.user!.id } });
  res.json({ message: "Cart cleared" });
}

// ── Wishlist ──────────────────────────────────────────

export async function getWishlist(req: AuthRequest, res: Response) {
  const items = await prisma.wishlistItem.findMany({
    where: { userId: req.user!.id },
    include: { product: { include: { images: { take: 1 }, variants: { take: 1 } } } },
    orderBy: { createdAt: "desc" },
  });
  res.json({ data: items });
}

export async function toggleWishlist(req: AuthRequest, res: Response) {
  const { productId } = z.object({ productId: z.string() }).parse(req.body);

  const exists = await prisma.wishlistItem.findUnique({
    where: { userId_productId: { userId: req.user!.id, productId } },
  });

  if (exists) {
    await prisma.wishlistItem.delete({ where: { id: exists.id } });
    return res.json({ data: { wishlisted: false } });
  }

  await prisma.wishlistItem.create({ data: { userId: req.user!.id, productId } });
  res.json({ data: { wishlisted: true } });
}

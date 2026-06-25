import { Request, Response } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma";
import { AppError } from "../middleware/errorHandler";
import type { AuthRequest } from "../middleware/auth";

// ── Reviews ───────────────────────────────────────────

export async function createReview(req: AuthRequest, res: Response) {
  const { productId, rating, title, comment } = z.object({
    productId: z.string(),
    rating: z.number().int().min(1).max(5),
    title: z.string().min(3),
    comment: z.string().min(10),
  }).parse(req.body);

  // Verify purchase
  const purchased = await prisma.orderItem.findFirst({
    where: { productId, order: { userId: req.user!.id, status: "DELIVERED" } },
  });

  const review = await prisma.review.create({
    data: { productId, userId: req.user!.id, rating, title, comment, verified: !!purchased },
  });

  res.status(201).json({ data: review });
}

export async function getProductReviews(req: Request, res: Response) {
  const reviews = await prisma.review.findMany({
    where: { productId: req.params.productId },
    include: { user: { select: { fullName: true } } },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  res.json({ data: reviews });
}

// ── Coupons ───────────────────────────────────────────

export async function validateCoupon(req: Request, res: Response) {
  const { code, orderTotal } = z.object({ code: z.string(), orderTotal: z.number() }).parse(req.body);

  const coupon = await prisma.coupon.findFirst({
    where: {
      code: code.toUpperCase(),
      isActive: true,
      expiresAt: { gt: new Date() },
    },
  });

  if (!coupon) throw new AppError("Invalid or expired coupon code", 400);
  if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) throw new AppError("This coupon has reached its usage limit", 400);
  if (coupon.minOrder && orderTotal < Number(coupon.minOrder)) {
    throw new AppError(`Minimum order of ৳${coupon.minOrder} required for this coupon`, 400);
  }

  const discount = coupon.type === "FLAT" ? Number(coupon.value) : (orderTotal * Number(coupon.value)) / 100;
  res.json({ data: { valid: true, type: coupon.type, value: Number(coupon.value), discount } });
}

export async function createCoupon(req: Request, res: Response) {
  const coupon = await prisma.coupon.create({ data: req.body });
  res.status(201).json({ data: coupon });
}

export async function listCoupons(_req: Request, res: Response) {
  const coupons = await prisma.coupon.findMany({ orderBy: { createdAt: "desc" } });
  res.json({ data: coupons });
}

// ── User profile ──────────────────────────────────────

export async function updateProfile(req: AuthRequest, res: Response) {
  const { fullName, phone } = z.object({
    fullName: z.string().min(2),
    phone: z.string().regex(/^(?:\+?880|0)1[3-9]\d{8}$/),
  }).parse(req.body);

  const user = await prisma.user.update({
    where: { id: req.user!.id },
    data: { fullName, phone },
    select: { id: true, fullName: true, email: true, phone: true },
  });
  res.json({ data: user });
}

export async function changePassword(req: AuthRequest, res: Response) {
  const { current, password } = z.object({
    current: z.string().min(1),
    password: z.string().min(8),
  }).parse(req.body);

  const user = await prisma.user.findUnique({ where: { id: req.user!.id } });
  if (!user) throw new AppError("User not found", 404);

  const valid = await bcrypt.compare(current, user.passwordHash);
  if (!valid) throw new AppError("Current password is incorrect", 400);

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash } });
  res.json({ message: "Password updated successfully" });
}

export async function getUserAddresses(req: AuthRequest, res: Response) {
  const addresses = await prisma.address.findMany({ where: { userId: req.user!.id } });
  res.json({ data: addresses });
}

export async function createAddress(req: AuthRequest, res: Response) {
  const address = await prisma.address.create({
    data: { ...req.body, userId: req.user!.id },
  });
  res.status(201).json({ data: address });
}

export async function deleteAddress(req: AuthRequest, res: Response) {
  await prisma.address.deleteMany({ where: { id: req.params.id, userId: req.user!.id } });
  res.json({ message: "Address deleted" });
}

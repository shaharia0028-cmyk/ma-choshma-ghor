import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../config/prisma";
import { AppError } from "../middleware/errorHandler";
import { sendEmail } from "../services/email";
import type { AuthRequest } from "../middleware/auth";

function generateOrderNumber() {
  return `MCG-${Date.now().toString(36).toUpperCase()}`;
}

const createOrderSchema = z.object({
  deliveryLine1: z.string().min(5),
  deliveryCity: z.string().min(2),
  deliveryPostal: z.string().min(4),
  notes: z.string().optional(),
  paymentMethod: z.enum(["SSLCOMMERZ", "BKASH", "NAGAD", "COD"]),
  couponCode: z.string().optional(),
  items: z.array(z.object({
    productId: z.string(),
    variantId: z.string(),
    quantity: z.number().int().min(1),
  })).min(1),
});

export async function createOrder(req: AuthRequest, res: Response) {
  const data = createOrderSchema.parse(req.body);

  // Validate products & variants, compute subtotal
  let subtotal = 0;
  const orderItems = [];

  for (const item of data.items) {
    const product = await prisma.product.findUnique({
      where: { id: item.productId },
      include: { variants: true },
    });
    if (!product) throw new AppError(`Product ${item.productId} not found`, 404);

    const variant = product.variants.find((v) => v.id === item.variantId);
    if (!variant) throw new AppError(`Variant ${item.variantId} not found`, 404);
    if (variant.stock < item.quantity) throw new AppError(`Insufficient stock for ${product.name}`, 400);

    const unitPrice = Number(variant.priceOverride ?? product.price);
    subtotal += unitPrice * item.quantity;
    orderItems.push({ productId: product.id, variantId: variant.id, productName: product.name, variantLabel: variant.label, quantity: item.quantity, unitPrice });
  }

  // Coupon
  let discount = 0;
  if (data.couponCode) {
    const coupon = await prisma.coupon.findFirst({
      where: { code: data.couponCode.toUpperCase(), isActive: true, expiresAt: { gt: new Date() } },
    });
    if (coupon) {
      if (!coupon.maxUses || coupon.usedCount < coupon.maxUses) {
        if (!coupon.minOrder || subtotal >= Number(coupon.minOrder)) {
          discount = coupon.type === "FLAT" ? Number(coupon.value) : (subtotal * Number(coupon.value)) / 100;
          await prisma.coupon.update({ where: { id: coupon.id }, data: { usedCount: { increment: 1 } } });
        }
      }
    }
  }

  const shippingFee = subtotal >= 3000 ? 0 : 120;
  const total = subtotal - discount + shippingFee;

  // Create order in a transaction
  const order = await prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId: req.user?.id,
        deliveryLine1: data.deliveryLine1,
        deliveryCity: data.deliveryCity,
        deliveryPostal: data.deliveryPostal,
        notes: data.notes,
        paymentMethod: data.paymentMethod,
        couponCode: data.couponCode,
        subtotal,
        shippingFee,
        discount,
        total,
        items: { create: orderItems },
      },
      include: { items: true },
    });

    // Decrement stock
    for (const item of data.items) {
      await tx.productVariant.update({
        where: { id: item.variantId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    return order;
  });

  // Send confirmation email
  if (req.user) {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (user) {
      await sendEmail({
        to: user.email,
        subject: `Order Confirmed — ${order.orderNumber}`,
        html: `<p>Hi ${user.fullName},</p><p>Thank you! Your order <strong>${order.orderNumber}</strong> has been confirmed. Total: ৳${total.toFixed(0)}.</p>`,
      }).catch(console.error);
    }
  }

  res.status(201).json({ data: order });
}

export async function getUserOrders(req: AuthRequest, res: Response) {
  const orders = await prisma.order.findMany({
    where: { userId: req.user!.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
  res.json({ data: orders });
}

export async function getOrder(req: AuthRequest, res: Response) {
  const order = await prisma.order.findFirst({
    where: { id: req.params.id, userId: req.user!.id },
    include: { items: true, address: true },
  });
  if (!order) throw new AppError("Order not found", 404);
  res.json({ data: order });
}

export async function cancelOrder(req: AuthRequest, res: Response) {
  const order = await prisma.order.findFirst({
    where: { id: req.params.id, userId: req.user!.id },
  });
  if (!order) throw new AppError("Order not found", 404);
  if (!["PENDING", "CONFIRMED"].includes(order.status)) {
    throw new AppError("This order can no longer be cancelled", 400);
  }
  const updated = await prisma.order.update({ where: { id: order.id }, data: { status: "CANCELLED" } });
  res.json({ data: updated });
}

// Admin
export async function listAllOrders(req: Request, res: Response) {
  const page = parseInt(req.query.page as string ?? "1");
  const limit = 20;
  const [total, orders] = await Promise.all([
    prisma.order.count(),
    prisma.order.findMany({
      skip: (page - 1) * limit, take: limit,
      include: { items: true, user: { select: { fullName: true, email: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);
  res.json({ data: orders, pagination: { total, page, limit, pages: Math.ceil(total / limit) } });
}

export async function updateOrderStatus(req: Request, res: Response) {
  const { status } = z.object({ status: z.enum(["CONFIRMED","PROCESSING","SHIPPED","DELIVERED","CANCELLED"]) }).parse(req.body);
  const order = await prisma.order.update({ where: { id: req.params.id }, data: { status } });
  res.json({ data: order });
}

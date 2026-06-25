import { Request, Response } from "express";
import { z } from "zod";
import SSLCommerzPayment from "sslcommerz-lts";
import { prisma } from "../config/prisma";
import { config } from "../config";
import { AppError } from "../middleware/errorHandler";
import type { AuthRequest } from "../middleware/auth";

// ─── SSLCommerz ────────────────────────────────────────

export async function initiateSSLCommerz(req: AuthRequest, res: Response) {
  const { orderId } = z.object({ orderId: z.string() }).parse(req.body);

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!order) throw new AppError("Order not found", 404);

  const user = req.user
    ? await prisma.user.findUnique({ where: { id: req.user.id } })
    : null;

  const data: Record<string, any> = {
    total_amount: Number(order.total),
    currency: "BDT",
    tran_id: order.orderNumber,
    success_url: `${config.frontendUrl}/api/payments/sslcommerz/success`,
    fail_url: `${config.frontendUrl}/api/payments/sslcommerz/fail`,
    cancel_url: `${config.frontendUrl}/api/payments/sslcommerz/cancel`,
    ipn_url: `${process.env.BACKEND_URL ?? "http://localhost:4000"}/api/v1/payments/sslcommerz/ipn`,
    product_name: "Ma Choshma Ghor Order",
    product_category: "Eyewear",
    product_profile: "general",
    cus_name: user?.fullName ?? order.guestName ?? "Customer",
    cus_email: user?.email ?? order.guestEmail ?? "customer@example.com",
    cus_phone: user?.phone ?? order.guestPhone ?? "01700000000",
    cus_add1: order.deliveryLine1,
    cus_city: order.deliveryCity,
    cus_country: "Bangladesh",
    ship_name: user?.fullName ?? "Customer",
    ship_add1: order.deliveryLine1,
    ship_city: order.deliveryCity,
    ship_country: "Bangladesh",
    multi_card_name: "mastercard,visacard,dbblmobilebanking",
  };

  const sslcz = new SSLCommerzPayment(
    config.sslcommerz.storeId,
    config.sslcommerz.storePass,
    config.sslcommerz.isLive
  );

  const apiResponse = await sslcz.init(data);
  if (apiResponse?.GatewayPageURL) {
    return res.json({ gatewayUrl: apiResponse.GatewayPageURL });
  }
  throw new AppError("Failed to initiate SSLCommerz payment", 500);
}

export async function sslCommerzIPN(req: Request, res: Response) {
  const { tran_id, status, val_id } = req.body as Record<string, string>;
  if (status !== "VALID" && status !== "VALIDATED") return res.json({ message: "ignored" });

  const sslcz = new SSLCommerzPayment(
    config.sslcommerz.storeId,
    config.sslcommerz.storePass,
    config.sslcommerz.isLive
  );

  const validation = await sslcz.validate({ val_id });
  if (validation?.status === "VALID" || validation?.status === "VALIDATED") {
    await prisma.order.updateMany({
      where: { orderNumber: tran_id },
      data: { paymentStatus: "PAID", paymentRef: val_id, status: "CONFIRMED" },
    });
  }

  res.json({ message: "ok" });
}

// ─── bKash ─────────────────────────────────────────────

async function getBkashToken(): Promise<string> {
  const resp = await fetch(`${config.bkash.baseUrl}/tokenized/checkout/token/grant`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      username: config.bkash.username,
      password: config.bkash.password,
    },
    body: JSON.stringify({ app_key: config.bkash.appKey, app_secret: config.bkash.appSecret }),
  });
  const data = await resp.json() as any;
  if (!data.id_token) throw new AppError("Failed to authenticate with bKash", 500);
  return data.id_token;
}

export async function initiateBkash(req: AuthRequest, res: Response) {
  const { orderId } = z.object({ orderId: z.string() }).parse(req.body);
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) throw new AppError("Order not found", 404);

  const token = await getBkashToken();

  const resp = await fetch(`${config.bkash.baseUrl}/tokenized/checkout/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
      "X-APP-Key": config.bkash.appKey,
    },
    body: JSON.stringify({
      mode: "0011",
      payerReference: order.id,
      callbackURL: `${config.frontendUrl}/api/payments/bkash/callback`,
      amount: Number(order.total).toFixed(2),
      currency: "BDT",
      intent: "sale",
      merchantInvoiceNumber: order.orderNumber,
    }),
  });

  const data = await resp.json() as any;
  if (data?.bkashURL) return res.json({ bkashURL: data.bkashURL, paymentID: data.paymentID });
  throw new AppError(data?.statusMessage ?? "bKash payment initiation failed", 500);
}

export async function executeBkash(req: Request, res: Response) {
  const { paymentID } = z.object({ paymentID: z.string() }).parse(req.body);
  const token = await getBkashToken();

  const resp = await fetch(`${config.bkash.baseUrl}/tokenized/checkout/execute`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: token, "X-APP-Key": config.bkash.appKey },
    body: JSON.stringify({ paymentID }),
  });

  const data = await resp.json() as any;
  if (data?.transactionStatus === "Completed") {
    await prisma.order.updateMany({
      where: { orderNumber: data.merchantInvoiceNumber },
      data: { paymentStatus: "PAID", paymentRef: data.trxID, status: "CONFIRMED" },
    });
    return res.json({ success: true, trxID: data.trxID });
  }
  throw new AppError(data?.statusMessage ?? "bKash payment execution failed", 400);
}

// ─── Nagad ─────────────────────────────────────────────

export async function initiateNagad(req: AuthRequest, res: Response) {
  const { orderId } = z.object({ orderId: z.string() }).parse(req.body);
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) throw new AppError("Order not found", 404);

  // Nagad requires RSA key-based signed requests. This is the skeleton
  // that you complete with your live Nagad merchant credentials.
  const merchantId = config.nagad.merchantId;
  const ordNo = order.orderNumber;
  const callbackUrl = `${config.frontendUrl}/api/payments/nagad/callback`;

  // In production: sign the request with your Nagad PG public key
  // and your merchant private key per Nagad API spec.
  const initUrl = `${config.nagad.baseUrl}/api/dfs/check-out/initialize/${merchantId}/${ordNo}`;

  res.json({
    message: "Nagad integration skeleton ready. Add RSA signing with your live credentials.",
    initUrl,
    callbackUrl,
  });
}

// ─── COD ───────────────────────────────────────────────

export async function confirmCOD(req: Request, res: Response) {
  const { orderId } = z.object({ orderId: z.string() }).parse(req.body);
  const order = await prisma.order.update({
    where: { id: orderId },
    data: { status: "CONFIRMED" },
  });
  res.json({ data: order });
}

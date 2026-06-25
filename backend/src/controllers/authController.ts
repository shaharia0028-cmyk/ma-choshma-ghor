import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { z } from "zod";
import { prisma } from "../config/prisma";
import { config } from "../config";
import { AppError } from "../middleware/errorHandler";
import { sendEmail } from "../services/email";
import type { AuthRequest } from "../middleware/auth";

// ── Validation schemas ───────────────────────────────
const bdPhone = /^(?:\+?880|0)1[3-9]\d{8}$/;

const registerSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().regex(bdPhone, "Invalid Bangladeshi phone number"),
  password: z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

// ── Helpers ──────────────────────────────────────────
function signToken(userId: string, role: string) {
  return jwt.sign({ sub: userId, role }, config.jwt.secret, { expiresIn: config.jwt.expiresIn as any });
}

// ── Handlers ─────────────────────────────────────────
export async function register(req: Request, res: Response) {
  const data = registerSchema.parse(req.body);

  const exists = await prisma.user.findFirst({
    where: { OR: [{ email: data.email }, { phone: data.phone }] },
  });
  if (exists) throw new AppError("Email or phone already registered", 409);

  const passwordHash = await bcrypt.hash(data.password, 12);
  const emailVerifyToken = crypto.randomBytes(32).toString("hex");

  const user = await prisma.user.create({
    data: { fullName: data.fullName, email: data.email, phone: data.phone, passwordHash, emailVerifyToken },
    select: { id: true, fullName: true, email: true, phone: true, role: true },
  });

  await sendEmail({
    to: data.email,
    subject: "Verify your Ma Choshma Ghor account",
    html: `<p>Hi ${data.fullName},</p><p>Please verify your email: <a href="${config.frontendUrl}/verify-email?token=${emailVerifyToken}">Verify Email</a></p>`,
  });

  const token = signToken(user.id, user.role);
  res.status(201).json({ token, user });
}

export async function login(req: Request, res: Response) {
  const data = loginSchema.parse(req.body);

  const user = await prisma.user.findUnique({ where: { email: data.email } });
  if (!user) throw new AppError("Invalid email or password", 401);

  const valid = await bcrypt.compare(data.password, user.passwordHash);
  if (!valid) throw new AppError("Invalid email or password", 401);

  const token = signToken(user.id, user.role);
  res.json({
    token,
    user: { id: user.id, fullName: user.fullName, email: user.email, phone: user.phone, role: user.role },
  });
}

export async function getMe(req: AuthRequest, res: Response) {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.id },
    select: { id: true, fullName: true, email: true, phone: true, role: true, emailVerified: true },
  });
  if (!user) throw new AppError("User not found", 404);
  res.json({ user });
}

export async function forgotPassword(req: Request, res: Response) {
  const { email } = z.object({ email: z.string().email() }).parse(req.body);

  const user = await prisma.user.findUnique({ where: { email } });
  // Always return 200 to avoid user enumeration
  if (!user) return res.json({ message: "If that email exists, a reset link has been sent." });

  const resetToken = crypto.randomBytes(32).toString("hex");
  const resetTokenExpiry = new Date(Date.now() + 30 * 60 * 1000); // 30 min

  await prisma.user.update({ where: { id: user.id }, data: { resetToken, resetTokenExpiry } });

  await sendEmail({
    to: email,
    subject: "Reset your Ma Choshma Ghor password",
    html: `<p>Hi ${user.fullName},</p><p>Reset your password: <a href="${config.frontendUrl}/reset-password?token=${resetToken}">Reset Password</a></p><p>This link expires in 30 minutes.</p>`,
  });

  res.json({ message: "If that email exists, a reset link has been sent." });
}

export async function resetPassword(req: Request, res: Response) {
  const { token, password } = z.object({
    token: z.string().min(1),
    password: z.string().min(8),
  }).parse(req.body);

  const user = await prisma.user.findFirst({
    where: { resetToken: token, resetTokenExpiry: { gt: new Date() } },
  });
  if (!user) throw new AppError("Invalid or expired reset token", 400);

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash, resetToken: null, resetTokenExpiry: null },
  });

  res.json({ message: "Password updated successfully." });
}

export async function verifyEmail(req: Request, res: Response) {
  const { token } = z.object({ token: z.string().min(1) }).parse(req.body);

  const user = await prisma.user.findFirst({ where: { emailVerifyToken: token } });
  if (!user) throw new AppError("Invalid verification token", 400);

  await prisma.user.update({
    where: { id: user.id },
    data: { emailVerified: true, emailVerifyToken: null },
  });

  res.json({ message: "Email verified successfully." });
}

import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config";
import { AppError } from "./errorHandler";
import { prisma } from "../config/prisma";

export interface AuthRequest extends Request {
  user?: { id: string; role: string };
}

export async function authenticate(req: AuthRequest, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) throw new AppError("Authentication required", 401);

  const token = header.slice(7);
  try {
    const payload = jwt.verify(token, config.jwt.secret) as { sub: string; role: string };
    // Lightweight DB check to catch revoked users
    const user = await prisma.user.findUnique({ where: { id: payload.sub }, select: { id: true, role: true } });
    if (!user) throw new AppError("User not found", 401);
    req.user = { id: user.id, role: user.role };
    next();
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError("Invalid or expired token", 401);
  }
}

export function requireAdmin(req: AuthRequest, _res: Response, next: NextFunction) {
  if (req.user?.role !== "ADMIN") throw new AppError("Admin access required", 403);
  next();
}

export function optionalAuth(req: AuthRequest, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return next();
  const token = header.slice(7);
  try {
    const payload = jwt.verify(token, config.jwt.secret) as { sub: string; role: string };
    req.user = { id: payload.sub, role: payload.role };
  } catch {
    // Ignore invalid token — treat as unauthenticated
  }
  next();
}

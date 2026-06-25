import { Router } from "express";
import { listAllOrders, updateOrderStatus } from "../controllers/orderController";
import { authenticate, requireAdmin } from "../middleware/auth";
import { prisma } from "../config/prisma";
const router = Router();
router.use(authenticate, requireAdmin);
router.get("/orders", listAllOrders);
router.patch("/orders/:id/status", updateOrderStatus);
router.get("/stats", async (_req, res) => {
  const [totalOrders, totalUsers, totalProducts, revenue] = await Promise.all([
    prisma.order.count(),
    prisma.user.count(),
    prisma.product.count(),
    prisma.order.aggregate({ where: { paymentStatus: "PAID" }, _sum: { total: true } }),
  ]);
  res.json({ data: { totalOrders, totalUsers, totalProducts, revenue: Number(revenue._sum.total ?? 0) } });
});
router.get("/users", async (_req, res) => {
  const users = await prisma.user.findMany({
    select: { id: true, fullName: true, email: true, phone: true, role: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });
  res.json({ data: users });
});
export default router;

import { Router } from "express";
import { prisma } from "../config/prisma";
const router = Router();
router.get("/", async (_req, res) => {
  const categories = await prisma.category.findMany();
  res.json({ data: categories });
});
export default router;

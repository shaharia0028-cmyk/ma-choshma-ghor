import { Router } from "express";
import { validateCoupon, createCoupon, listCoupons } from "../controllers/userController";
import { authenticate, requireAdmin } from "../middleware/auth";
const router = Router();
router.post("/validate", validateCoupon);
router.get("/", authenticate, requireAdmin, listCoupons);
router.post("/", authenticate, requireAdmin, createCoupon);
export default router;

import { Router } from "express";
import { createReview, getProductReviews } from "../controllers/userController";
import { authenticate } from "../middleware/auth";
const router = Router();
router.get("/:productId", getProductReviews);
router.post("/", authenticate, createReview);
export default router;

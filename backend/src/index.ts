import "express-async-errors";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { config } from "./config";
import { errorHandler } from "./middleware/errorHandler";
import { notFoundHandler } from "./middleware/notFoundHandler";

// Routes
import authRoutes from "./routes/auth";
import productRoutes from "./routes/products";
import categoryRoutes from "./routes/categories";
import cartRoutes from "./routes/cart";
import wishlistRoutes from "./routes/wishlist";
import orderRoutes from "./routes/orders";
import reviewRoutes from "./routes/reviews";
import couponRoutes from "./routes/coupons";
import paymentRoutes from "./routes/payments";
import userRoutes from "./routes/users";
import adminRoutes from "./routes/admin";

const app = express();

// ── Security middleware ──────────────────────────────
app.use(helmet());
app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
}));

// ── Rate limiting ────────────────────────────────────
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100, standardHeaders: true, legacyHeaders: false });
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: { error: "Too many attempts. Please try again in 15 minutes." } });
app.use("/api/v1/auth", authLimiter);
app.use(limiter);

// ── Body parsing ─────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ── Logging ──────────────────────────────────────────
if (config.env !== "test") app.use(morgan(config.env === "production" ? "combined" : "dev"));

// ── Health check ─────────────────────────────────────
app.get("/health", (_req, res) => res.json({ status: "ok", timestamp: new Date().toISOString() }));

// ── API Routes ───────────────────────────────────────
const v1 = "/api/v1";
app.use(`${v1}/auth`, authRoutes);
app.use(`${v1}/products`, productRoutes);
app.use(`${v1}/categories`, categoryRoutes);
app.use(`${v1}/cart`, cartRoutes);
app.use(`${v1}/wishlist`, wishlistRoutes);
app.use(`${v1}/orders`, orderRoutes);
app.use(`${v1}/reviews`, reviewRoutes);
app.use(`${v1}/coupons`, couponRoutes);
app.use(`${v1}/payments`, paymentRoutes);
app.use(`${v1}/users`, userRoutes);
app.use(`${v1}/admin`, adminRoutes);

// ── Error handling ───────────────────────────────────
app.use(notFoundHandler);
app.use(errorHandler);

// ── Start ────────────────────────────────────────────
app.listen(config.port, () => {
  console.log(`✅  Ma Choshma Ghor API running on port ${config.port} [${config.env}]`);
});

export default app;

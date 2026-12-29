import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDb from "./config/db.js";
import configureCloudinary from "./config/cloudinary.js";
import cartRoutes from "./routes/cartRoutes.js";
import homeRoutes from "./routes/homeRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();
const origins = (process.env.ALLOWED_ORIGINS || "http://localhost:5173,http://localhost:5174")
  .split(",").map(s => s.trim()).filter(Boolean);
app.use(cors({ origin: (origin, cb) => cb(null, !origin || origins.includes(origin)) }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));
app.use(express.json({ limit: "100kb" }));
app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use(homeRoutes, cartRoutes, paymentRoutes, adminRoutes);
app.use((error, req, res, next) => {
  console.error(error.message);
  const uploadError = error.name === "MulterError" || error.message?.startsWith("Only JPEG");
  res.status(uploadError ? 400 : 500).json({ success: false, message: uploadError ? error.message : "Request failed" });
});

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must contain at least 32 characters");
}
configureCloudinary();
await connectDb();
if (process.env.SEED_ADMIN === "true") {
  const { seedAdmin } = await import("./scripts/seed-admin.js");
  await seedAdmin();
}
if (process.env.SEED_DEMO_DATA === "true") {
  const { default: seedProducts } = await import("./scripts/seed-products.js");
  await seedProducts();
}
app.listen(process.env.PORT || 8000, "0.0.0.0", () => console.log("API listening"));

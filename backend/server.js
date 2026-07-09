import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import rateLimit from "express-rate-limit";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";

dotenv.config();
connectDB();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// ----- Security & core middleware -----
app.use(helmet({ crossOriginResourcePolicy: false })); // allow images to be served cross-origin
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// General API rate limit to blunt abuse/scraping.
app.use(
  "/api",
  rateLimit({ windowMs: 15 * 60 * 1000, max: 300, message: { message: "Too many requests, slow down." } })
);

// Serve uploaded product images statically.
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ----- Routes -----
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/reviews", reviewRoutes);

app.get("/api/health", (req, res) => res.json({ status: "ok", time: new Date().toISOString() }));

// 404 handler
app.use("/api", (req, res) => res.status(404).json({ message: "Route not found" }));

// Centralized error handler (e.g. Multer file errors land here too)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: err.message || "Internal server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Classic Opticals API running on port ${PORT}`));

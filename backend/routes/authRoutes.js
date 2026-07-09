import express from "express";
import rateLimit from "express-rate-limit";
import { loginAdmin, getProfile } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Throttle login attempts to slow down brute-force attacks.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: "Too many login attempts. Please try again in 15 minutes." },
});

router.post("/login", loginLimiter, loginAdmin);
router.get("/me", protect, getProfile);

export default router;

import express from "express";
import { deleteReview, getAllReviewsAdmin } from "../controllers/reviewController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/admin/all", protect, getAllReviewsAdmin);
router.delete("/:id", protect, deleteReview);

export default router;

import express from "express";
import {
  getProducts,
  getProductById,
  getFeaturedProducts,
  getAllProductsAdmin,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { getProductReviews, createReview } from "../controllers/reviewController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadProductImages } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// ----- Public storefront -----
router.get("/", getProducts);
router.get("/featured", getFeaturedProducts);
router.get("/admin/all", protect, getAllProductsAdmin); // must be above /:id
router.get("/:id", getProductById);

// ----- Reviews nested under a product -----
router.get("/:productId/reviews", getProductReviews);
router.post("/:productId/reviews", createReview);

// ----- Admin-only management -----
router.post("/", protect, uploadProductImages, createProduct);
router.put("/:id", protect, uploadProductImages, updateProduct);
router.delete("/:id", protect, deleteProduct);

export default router;

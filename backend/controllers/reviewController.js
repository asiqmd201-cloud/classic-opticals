import Review from "../models/Review.js";
import Product from "../models/Product.js";

// Recalculates and persists a product's average rating + review count.
const recalcProductRating = async (productId) => {
  const stats = await Review.aggregate([
    { $match: { product: productId, isApproved: true } },
    { $group: { _id: "$product", avg: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);

  const { avg = 0, count = 0 } = stats[0] || {};
  await Product.findByIdAndUpdate(productId, {
    ratingAverage: Math.round(avg * 10) / 10,
    ratingCount: count,
  });
};

// @route GET /api/products/:productId/reviews
// @access Public
export const getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      product: req.params.productId,
      isApproved: true,
    }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch reviews", error: error.message });
  }
};

// @route POST /api/products/:productId/reviews
// @desc  Any site visitor can submit a review - no login required.
// @access Public
export const createReview = async (req, res) => {
  try {
    const { name, rating, comment } = req.body;
    const { productId } = req.params;

    if (!name || !rating || !comment) {
      return res.status(400).json({ message: "Name, rating and comment are required" });
    }
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const review = await Review.create({ product: productId, name, rating, comment });
    await recalcProductRating(productId);

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: "Failed to submit review", error: error.message });
  }
};

// @route DELETE /api/reviews/:id
// @desc  Admin moderation - remove inappropriate/spam reviews.
// @access Private (admin)
export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });

    const productId = review.product;
    await review.deleteOne();
    await recalcProductRating(productId);

    res.json({ message: "Review deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete review", error: error.message });
  }
};

// @route GET /api/reviews/admin/all
// @access Private (admin)
export const getAllReviewsAdmin = async (req, res) => {
  try {
    const reviews = await Review.find({}).populate("product", "name").sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch reviews", error: error.message });
  }
};

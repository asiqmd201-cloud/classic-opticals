import { useState } from "react";
import toast from "react-hot-toast";
import StarRating from "./StarRating.jsx";
import { submitReview } from "../services/api.js";

const ReviewForm = ({ productId, onSubmitted }) => {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim() || rating === 0) {
      toast.error("Please add your name, a rating, and a comment.");
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await submitReview(productId, { name, rating, comment });
      toast.success("Thanks for your review!");
      setName("");
      setRating(0);
      setComment("");
      onSubmitted?.(data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-mist rounded-2xl p-6 space-y-4">
      <h3 className="font-display text-lg">Write a review</h3>

      <div>
        <label className="block text-sm font-medium text-ink/70 mb-1" htmlFor="review-name">
          Your name
        </label>
        <input
          id="review-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          className="w-full rounded-lg border border-mist px-3 py-2 text-sm focus:outline-none focus:border-brass"
          placeholder="Jane Doe"
        />
      </div>

      <div>
        <span className="block text-sm font-medium text-ink/70 mb-1">Your rating</span>
        <StarRating value={rating} onChange={setRating} interactive size={26} />
      </div>

      <div>
        <label className="block text-sm font-medium text-ink/70 mb-1" htmlFor="review-comment">
          Your review
        </label>
        <textarea
          id="review-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          maxLength={800}
          rows={4}
          className="w-full rounded-lg border border-mist px-3 py-2 text-sm focus:outline-none focus:border-brass"
          placeholder="Tell other shoppers how these glasses fit and feel..."
        />
      </div>

      <button type="submit" disabled={submitting} className="btn-primary">
        {submitting ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
};

export default ReviewForm;

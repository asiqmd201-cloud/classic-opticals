import StarRating from "./StarRating.jsx";

const ReviewList = ({ reviews, ratingAverage, ratingCount }) => (
  <div>
    <div className="flex items-center gap-3 mb-6">
      <span className="font-display text-3xl">{ratingAverage?.toFixed(1) || "0.0"}</span>
      <div>
        <StarRating value={ratingAverage} size={16} />
        <p className="text-xs text-ink/50 mt-0.5">
          Based on {ratingCount || 0} review{ratingCount === 1 ? "" : "s"}
        </p>
      </div>
    </div>

    {reviews.length === 0 ? (
      <p className="text-sm text-ink/50">Be the first to review this product.</p>
    ) : (
      <ul className="space-y-5">
        {reviews.map((review) => (
          <li key={review._id} className="border-b border-mist pb-5">
            <div className="flex items-center justify-between">
              <span className="font-medium text-sm">{review.name}</span>
              <span className="text-xs text-ink/40">
                {new Date(review.createdAt).toLocaleDateString()}
              </span>
            </div>
            <StarRating value={review.rating} size={14} />
            <p className="text-sm text-ink/70 mt-2 leading-relaxed">{review.comment}</p>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default ReviewList;

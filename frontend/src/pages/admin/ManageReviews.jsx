import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import StarRating from "../../components/StarRating.jsx";
import { fetchAllReviewsAdmin, deleteReview } from "../../services/api.js";

const ManageReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await fetchAllReviewsAdmin();
      setReviews(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this review? This cannot be undone.")) return;
    try {
      await deleteReview(id);
      toast.success("Review deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete review");
    }
  };

  return (
    <div>
      <h1 className="text-2xl mb-6">Reviews</h1>

      <div className="bg-white border border-mist rounded-2xl divide-y divide-mist">
        {loading ? (
          <p className="p-6 text-sm text-ink/50">Loading...</p>
        ) : reviews.length === 0 ? (
          <p className="p-6 text-sm text-ink/50">No reviews yet.</p>
        ) : (
          reviews.map((r) => (
            <div key={r._id} className="p-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-ink/40">{r.product?.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-medium text-sm">{r.name}</span>
                  <StarRating value={r.rating} size={13} />
                </div>
                <p className="text-sm text-ink/70 mt-1">{r.comment}</p>
              </div>
              <button onClick={() => handleDelete(r._id)} className="text-clay text-sm font-medium shrink-0">
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageReviews;

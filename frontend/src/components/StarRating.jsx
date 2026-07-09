// Renders stars. When `interactive` is true, it's a controlled input for
// review submission; otherwise it's a read-only average rating display.
const StarRating = ({ value = 0, onChange, interactive = false, size = 18, showValue = false }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1" role={interactive ? "radiogroup" : "img"} aria-label={`Rating: ${value} out of 5`}>
      {stars.map((star) => {
        const filled = star <= Math.round(value);
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange(star)}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            className={interactive ? "cursor-pointer" : "cursor-default"}
            style={{ lineHeight: 0 }}
          >
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill={filled ? "#B4884B" : "none"}
              stroke={filled ? "#B4884B" : "#C6BFA8"}
              strokeWidth="1.5"
            >
              <path
                d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.6l-5.9 3.1 1.3-6.6-4.9-4.6 6.6-.8L12 2.5z"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        );
      })}
      {showValue && <span className="text-sm text-ink/60 ml-1">{value?.toFixed(1)}</span>}
    </div>
  );
};

export default StarRating;

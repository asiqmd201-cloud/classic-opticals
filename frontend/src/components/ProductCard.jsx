import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import StarRating from "./StarRating.jsx";

// Shown only when the admin hasn't uploaded a product photo yet - a
// simple lens glyph placeholder, never a stock photo standing in for
// real inventory.
const ImagePlaceholder = () => (
  <div className="w-full h-full flex items-center justify-center bg-mist text-ink/30">
    <svg width="56" height="32" viewBox="0 0 34 20" aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line x1="18.5" y1="10" x2="15.5" y2="10" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  </div>
);

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const hasDiscount = product.discountPercent > 0;
  const finalPrice = product.finalPrice ?? product.price;
  const outOfStock = product.stock <= 0;

  const handleBuyNow = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    navigate("/cart");
  };

  return (
    <div className="group bg-white rounded-2xl border border-mist overflow-hidden shadow-card transition-transform duration-300 hover:-translate-y-1">
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <ImagePlaceholder />
          )}

          {hasDiscount && (
            <span className="absolute top-3 left-3 bg-clay text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              -{product.discountPercent}%
            </span>
          )}
          {outOfStock && (
            <span className="absolute top-3 right-3 bg-ink/80 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              Out of Stock
            </span>
          )}
        </div>

        <div className="p-4">
          <p className="text-xs uppercase tracking-wide text-ink/40">{product.category?.name}</p>
          <h3 className="font-display text-lg mt-1 truncate">{product.name}</h3>
          <p className="text-sm text-ink/60 mt-1 line-clamp-2">{product.description}</p>

          <div className="mt-2">
            <StarRating value={product.ratingAverage} size={14} showValue />
            {product.ratingCount > 0 && (
              <span className="text-xs text-ink/40 ml-1">({product.ratingCount})</span>
            )}
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-xl text-ink">₹{finalPrice}</span>
            {hasDiscount && (
              <span className="text-sm text-ink/40 line-through">₹{product.price}</span>
            )}
          </div>
        </div>
      </Link>

      <div className="px-4 pb-4 flex gap-2">
        <button
          onClick={() => addToCart(product, 1)}
          disabled={outOfStock}
          className="flex-1 rounded-full border border-ink text-ink text-sm font-medium py-2.5 transition-colors hover:bg-ink hover:text-parchment disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink"
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          disabled={outOfStock}
          className="flex-1 rounded-full bg-brass text-ink text-sm font-semibold py-2.5 transition-colors hover:bg-bottle hover:text-parchment disabled:opacity-40"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

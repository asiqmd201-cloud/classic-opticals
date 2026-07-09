import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import StarRating from "../components/StarRating.jsx";
import ReviewForm from "../components/ReviewForm.jsx";
import ReviewList from "../components/ReviewList.jsx";
import { fetchProductById, fetchProductReviews } from "../services/api.js";
import { useCart } from "../context/CartContext.jsx";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [productRes, reviewsRes] = await Promise.all([
        fetchProductById(id),
        fetchProductReviews(id),
      ]);
      setProduct(productRes.data);
      setReviews(reviewsRes.data);
      setActiveImage(0);
    } catch (err) {
      toast.error("Product not found");
      navigate("/shop");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleReviewSubmitted = () => {
    // Refresh product (for updated average rating) and review list.
    loadData();
  };

  if (loading || !product) {
    return <div className="container-page py-24 text-center text-ink/50">Loading...</div>;
  }

  const hasDiscount = product.discountPercent > 0;
  const outOfStock = product.stock <= 0;

  return (
    <>
      <Helmet>
        <title>{product.name} | Classic Opticals</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <section className="container-page py-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-mist border border-mist">
            {product.images?.[activeImage] ? (
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-ink/30">
                No image uploaded yet
              </div>
            )}
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-3 mt-3">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                    activeImage === i ? "border-brass" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <p className="text-xs uppercase tracking-wide text-ink/40">{product.category?.name}</p>
          <h1 className="font-display text-3xl mt-1">{product.name}</h1>

          <div className="flex items-center gap-2 mt-3">
            <StarRating value={product.ratingAverage} showValue />
            <span className="text-sm text-ink/40">({product.ratingCount} reviews)</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl">₹{product.finalPrice}</span>
            {hasDiscount && (
              <>
                <span className="text-lg text-ink/40 line-through">₹{product.price}</span>
                <span className="text-sm font-semibold text-clay">Save {product.discountPercent}%</span>
              </>
            )}
          </div>

          <p className="mt-2 text-sm">
            {outOfStock ? (
              <span className="text-clay font-medium">Out of stock</span>
            ) : (
              <span className="text-bottle font-medium">In stock ({product.stock} available)</span>
            )}
          </p>

          <p className="mt-6 text-ink/70 leading-relaxed">{product.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm border-t border-mist pt-6">
            <div>
              <dt className="text-ink/40">Frame Type</dt>
              <dd className="font-medium">{product.frameType}</dd>
            </div>
            <div>
              <dt className="text-ink/40">Material</dt>
              <dd className="font-medium">{product.material || "—"}</dd>
            </div>
            <div>
              <dt className="text-ink/40">Fits</dt>
              <dd className="font-medium">{product.gender}</dd>
            </div>
            <div>
              <dt className="text-ink/40">SKU</dt>
              <dd className="font-medium font-mono text-xs">{product.sku || "—"}</dd>
            </div>
          </dl>

          <div className="mt-8 flex gap-3">
            <button
              onClick={() => addToCart(product, 1)}
              disabled={outOfStock}
              className="flex-1 btn-outline disabled:opacity-40"
            >
              Add to Cart
            </button>
            <button
              onClick={() => {
                addToCart(product, 1);
                navigate("/cart");
              }}
              disabled={outOfStock}
              className="flex-1 btn-primary disabled:opacity-40"
            >
              Buy Now
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-page py-12 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-mist">
        <ReviewList
          reviews={reviews}
          ratingAverage={product.ratingAverage}
          ratingCount={product.ratingCount}
        />
        <ReviewForm productId={product._id} onSubmitted={handleReviewSubmitted} />
      </section>
    </>
  );
};

export default ProductDetail;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Banner from "../components/Banner.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { fetchFeaturedProducts, fetchCategories } from "../services/api.js";

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [featuredRes, categoriesRes] = await Promise.all([
          fetchFeaturedProducts(),
          fetchCategories(),
        ]);
        setFeatured(featuredRes.data);
        setCategories(categoriesRes.data);
      } catch (err) {
        console.error("Failed to load homepage data", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <>
      <Helmet>
        <title>Classic Opticals | Eyewear Crafted to See You Clearly</title>
      </Helmet>

      <Banner />

      {/* Categories */}
      <section className="container-page py-16">
        <p className="section-eyebrow">Browse</p>
        <h2 className="text-3xl mt-2 mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/shop?category=${cat._id}`}
              className="group relative rounded-2xl border border-mist bg-white p-6 h-32 flex items-end overflow-hidden shadow-card transition-transform hover:-translate-y-1"
            >
              <span className="absolute -right-4 -top-4 w-16 h-16 rounded-full border border-brass/30 group-hover:border-brass transition-colors" />
              <span className="font-display text-lg relative z-10">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="container-page py-4 pb-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="section-eyebrow">Handpicked</p>
            <h2 className="text-3xl mt-2">Featured Frames</h2>
          </div>
          <Link to="/shop" className="text-sm font-medium text-ink/70 hover:text-brass hidden sm:block">
            View all frames →
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-80 rounded-2xl bg-mist/60 animate-pulse" />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <p className="text-ink/50 text-sm">
            No featured products yet. Check back soon, or the admin can mark products as
            "Featured" in the dashboard.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Home;

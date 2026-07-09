import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ProductCard from "../components/ProductCard.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import SearchSortBar from "../components/SearchSortBar.jsx";
import { fetchProducts, fetchCategories } from "../services/api.js";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(true);

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "newest";
  const page = Number(searchParams.get("page") || 1);

  useEffect(() => {
    fetchCategories().then((res) => setCategories(res.data));
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await fetchProducts({ search, category, sort, page, limit: 12 });
      setProducts(data.products);
      setTotalPages(data.totalPages);
      setTotalResults(data.totalResults);
    } catch (err) {
      console.error("Failed to load products", err);
    } finally {
      setLoading(false);
    }
  }, [search, category, sort, page]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page"); // reset pagination on filter change
    setSearchParams(next);
  };

  return (
    <>
      <Helmet>
        <title>Shop All Frames | Classic Opticals</title>
        <meta name="description" content="Browse eyeglasses, sunglasses, and reading glasses at Classic Opticals." />
      </Helmet>

      <section className="container-page py-12">
        <p className="section-eyebrow">Collection</p>
        <h1 className="text-3xl mt-2 mb-8">Shop All Frames</h1>

        <CategoryFilter
          categories={categories}
          activeCategory={category}
          onSelect={(id) => updateParam("category", id)}
        />

        <div className="mt-8">
          <SearchSortBar
            search={search}
            onSearchChange={(v) => updateParam("search", v)}
            sort={sort}
            onSortChange={(v) => updateParam("sort", v)}
            resultCount={totalResults}
          />
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-80 rounded-2xl bg-mist/60 animate-pulse" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-ink/50">No frames match your search. Try a different filter.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-10">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => updateParam("page", String(i + 1))}
                    className={`w-9 h-9 rounded-full text-sm font-medium ${
                      page === i + 1 ? "bg-ink text-parchment" : "border border-mist text-ink/70"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
};

export default Shop;

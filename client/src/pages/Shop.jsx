import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../components/ui/ProductCard";
import QuickView from "../components/ui/QuickView";
import SectionTitle from "../components/common/SectionTitle";
import { products, filters } from "../data/products";
import { useSearchParams } from "react-router-dom";

function Shop() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [filter, setFilter] = useState(
    filters.includes(initialCategory) ? initialCategory : "All"
  );
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const visibleProducts = useMemo(() => {
    let list = products.filter((p) => {
      const filterMatch = filter === "All" || p.category === filter;
      const queryMatch = p.name.toLowerCase().includes(query.toLowerCase());
      return filterMatch && queryMatch;
    });

    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [filter, query, sortBy]);

  return (
    <>
      <div className="page-hero page-hero--shop">
        <div className="shell">
          <SectionTitle
            kicker="Everything Neevar"
            title={<>Shop our collection.<br /><em>Made for you.</em></>}
            text="Every product is handcrafted with care, made from 100% natural materials."
          />
        </div>
      </div>

      <section className="products-section shop-page">
        <div className="shell">
          <div className="products-toolbar">
            <div className="filter-tabs">
              {filters.map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={filter === item ? "active" : ""}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="shop-toolbar-right">
              <label className="product-search">
                <Search size={16} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products"
                />
                {query && (
                  <button onClick={() => setQuery("")} aria-label="Clear search">
                    <X size={14} />
                  </button>
                )}
              </label>
              <div className="sort-select">
                <SlidersHorizontal size={15} />
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort products">
                  <option value="default">Sort: Default</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          <p className="results-count">
            Showing {visibleProducts.length} product{visibleProducts.length !== 1 ? "s" : ""}
          </p>

          <motion.div layout className="products-grid">
            <AnimatePresence>
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
              ))}
            </AnimatePresence>
          </motion.div>

          {visibleProducts.length === 0 && (
            <div className="empty-products">
              <p>No products found. Try a different filter or search term.</p>
              <button className="button outline" onClick={() => { setFilter("All"); setQuery(""); }}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {quickViewProduct && (
          <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

export default Shop;

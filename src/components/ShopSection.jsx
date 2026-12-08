import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PRODUCTS,
  buildWhatsAppUrl,
  formatMoney,
} from "../data/products";

export default function ShopSection({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  searchBoxRef,
  searchInputRef,
  onAddToCart,
  onQuickView,
}) {
  const [selectedVariants, setSelectedVariants] = useState({
    "handwash-500": "Green",
  });

  const normalizedQuery = searchQuery.toLowerCase().trim();
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  function getSelectedVariant(product) {
    if (!product.variants?.length) return null;
    return selectedVariants[product.id] || product.variants[0].id;
  }

  return (
    <section className="shop-section section-wrap" id="shop">
      <motion.div
        className="section-heading shop-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.18 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <p className="eyebrow">THE AK COLLECTION</p>
          <h2>
            Everyday favourites.
            <br />
            <em>Ready to shop.</em>
          </h2>
        </div>
        <p className="section-description">
          Explore the current AK Cleaner range. Choose a size, check the price
          and add your favourites to your bag.
        </p>
      </motion.div>

      <div className="shop-tools">
        {activeCategory !== "all" ? (
          <button
            type="button"
            className="active-category-reset"
            onClick={() => onCategoryChange("all")}
          >
            Showing: {activeCategory} <span>Show all ×</span>
          </button>
        ) : (
          <span className="shop-count-label">
            All {filteredProducts.length} essentials
          </span>
        )}

        <label className="search-box" id="searchBox" ref={searchBoxRef}>
          <span>⌕</span>
          <input
            ref={searchInputRef}
            id="productSearch"
            type="search"
            placeholder="Find a product..."
            aria-label="Search products"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </label>
      </div>

      <motion.div layout className="product-grid" id="productGrid">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => {
            const activeVariant = getSelectedVariant(product);
            const cartItemId = activeVariant
              ? `${product.id}__${activeVariant}`
              : product.id;
            const whatsappMsg = activeVariant
              ? `${product.whatsappText} (${activeVariant})`
              : product.whatsappText;

            return (
              <motion.article
                layout
                key={product.id}
                className="product-card"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, amount: 0.12 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -6, scale: 1.012 }}
              >
                <div className="product-visual">
                  <span className="product-tag">{product.tag}</span>
                  <button
                    type="button"
                    className="quick-view"
                    onClick={() => onQuickView(product)}
                  >
                    Quick view ↗
                  </button>
                  <img src={product.image} alt={product.alt} />
                </div>

                <div className="product-meta">
                  <div>
                    <p className="product-type">{product.typeLabel}</p>
                    <h3>
                      {product.title} <span>{product.size}</span>
                    </h3>
                  </div>
                  <strong>{formatMoney(product.price)}</strong>
                </div>

                {product.variants && (
                  <div
                    className="variant-picker"
                    role="group"
                    aria-label="Choose variant"
                  >
                    <span className="variant-label">Color:</span>
                    <div className="variant-options">
                      {product.variants.map((variant) => (
                        <button
                          key={variant.id}
                          type="button"
                          className={`variant-btn${activeVariant === variant.id ? " active" : ""}`}
                          onClick={() =>
                            setSelectedVariants((prev) => ({
                              ...prev,
                              [product.id]: variant.id,
                            }))
                          }
                        >
                          <i
                            className="variant-dot"
                            style={{ backgroundColor: variant.color }}
                          />
                          {variant.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="product-actions">
                  <motion.button
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    className="add-button"
                    onClick={() => onAddToCart(cartItemId)}
                  >
                    Add to bag <span>＋</span>
                  </motion.button>
                  <a
                    href={buildWhatsAppUrl(whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask on WhatsApp ↗
                  </a>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {filteredProducts.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="no-results"
        >
          No products match that search. Try another name.
        </motion.p>
      )}

      <p className="price-note">
        Prices are listed in Pakistani Rupees (PKR). Please confirm availability
        and final order details on WhatsApp.
      </p>
    </section>
  );
}
